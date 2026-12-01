// Script for selecting and zipping files from the extension directory.
// This simply makes it easier to distribute the extension until it can
// be published to the respective browser stores.

import yazl from 'yazl';
import { createWriteStream } from 'node:fs';
import { mkdir, readdir, rm, stat } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDirectory = path.join(root, 'dist');
const browserTargets = [
  { directory: 'Chromium', archive: 'chromium.zip' },
  { directory: 'Edge', archive: 'edge.zip' },
  { directory: 'Firefox', archive: 'firefox.zip' },
];

async function addDirectory(zipfile, directory, archiveRoot) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await addDirectory(zipfile, filePath, archiveRoot);
    } else if (entry.isFile()) {
      const archivePath = path.relative(archiveRoot, filePath).split(path.sep).join('/');
      zipfile.addFile(filePath, archivePath);
    } else {
      throw new Error(`Unsupported file type in browser distribution: ${filePath}`);
    }
  }
}

async function zipDirectory(directory, output) {
  const zipfile = new yazl.ZipFile();
  const outputStream = createWriteStream(output);
  zipfile.once('error', (error) => zipfile.outputStream.destroy(error));
  const completed = pipeline(zipfile.outputStream, outputStream);

  try {
    await addDirectory(zipfile, directory, directory);
    zipfile.end();
    await completed;
  } catch (error) {
    zipfile.outputStream.destroy();
    outputStream.destroy();
    await rm(output, { force: true });
    throw error;
  }
}

async function main() {
  await mkdir(distDirectory, { recursive: true });
  await Promise.all(
    browserTargets.map((target) => rm(path.join(distDirectory, target.archive), { force: true })),
  );

  for (const target of browserTargets) {
    const directory = path.join(distDirectory, target.directory);
    const output = path.join(distDirectory, target.archive);
    const info = await stat(directory).catch((error) => {
      throw new Error(`Cannot package missing browser distribution ${target.directory}`, { cause: error });
    });

    if (!info.isDirectory()) {
      throw new Error(`${directory} is not a directory.`);
    }

    process.stdout.write(`Packaging ${target.directory}...\n`);
    await zipDirectory(directory, output);
    process.stdout.write(`Created ${output}\n`);
  }
}

main().catch((error) => {
  process.stderr.write(`Failed to package extensions: ${error.message}\n`);
  process.exitCode = 1;
});
