describe('extension storage', () => {
  let storage;
  let chromeApi;

  function loadStorage() {
    jest.resetModules();
    storage = require('../src/packages/common/LocalStorage.ts');
  }

  beforeEach(() => {
    chromeApi = {
      runtime: {
        getManifest: jest.fn(() => ({ version: 'test-version' })),
      },
      storage: {
        local: {
          get: jest.fn(),
          set: jest.fn(),
        },
      },
    };
    global.chrome = chromeApi;
    loadStorage();
  });

  afterEach(() => {
    delete global.chrome;
  });

  test('defines defaults using the installed extension version', () => {
    expect(storage.initialStorage).toEqual({
      version: 'test-version',
      showIcons: {
        github: true,
        githubgist: false,
        gitlab: true,
        bitbucket: true,
        pastebin: false,
        sourceforge: true,
      },
    });
  });

  test('initializes storage on first use', async () => {
    chromeApi.storage.local.get.mockImplementation((callback) => callback({}));

    await expect(storage.getStorage()).resolves.toEqual(storage.initialStorage);
    expect(chromeApi.storage.local.set).toHaveBeenCalledWith(storage.initialStorage);
  });

  test('returns existing storage without replacing it', async () => {
    const saved = { version: '1.2.3', showIcons: { github: false } };
    chromeApi.storage.local.get.mockImplementation((callback) => callback(saved));

    await expect(storage.getStorage()).resolves.toBe(saved);
    expect(chromeApi.storage.local.set).not.toHaveBeenCalled();
  });

  test('rejects when storage is unavailable', async () => {
    delete global.chrome.storage;
    loadStorage();

    await expect(storage.getStorage()).rejects.toThrow(
      'Storage is not accessible from this part of extension',
    );
  });

  test('writes caller-provided storage', () => {
    const saved = { version: '2', showIcons: {} };

    storage.setStorage(saved);

    expect(chromeApi.storage.local.set).toHaveBeenCalledWith(saved);
  });

  test('throws when setting storage is unavailable', () => {
    delete global.chrome.storage;

    expect(() => storage.setStorage({})).toThrow(
      'Storage is not accessible from this part of extension',
    );
  });

  test('persists and returns default storage when resetting', () => {
    expect(storage.resetStorage()).toBe(storage.initialStorage);
    expect(chromeApi.storage.local.set).toHaveBeenCalledWith(storage.initialStorage);
  });

  test('throws when resetting storage is unavailable', () => {
    delete global.chrome.storage;

    expect(() => storage.resetStorage()).toThrow(
      'Storage is not accessible from this part of extension',
    );
  });
});
