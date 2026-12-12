<p align="center">
<img src="assets/20261201_210335_icon128.png" alt="Icon" width="60">
</p>

[![codecov](https://codecov.io/gh/JohnteBrown/gitHub-vscode-icons-v3/graph/badge.svg?token=DKKFDDI7CA)](https://codecov.io/gh/JohnteBrown/gitHub-vscode-icons-v3) [![Chrome Web Store: MIT](https://img.shields.io/badge/Chrome_Web_Store-MIT-blueviolet?logo=Chrome+Web+Store&logoColor=FFFFFF)](https://chromewebstore.google.com/detail/github-vs-code-icons/llngfpehdikmpdfbdehpcjfghijlcpab?authuser=1&hl=en)
# GitHub VSCode Icons v3

A Manifest V3 browser extension that replaces githubs default icons with some snazzy vscode file and folder icons, with support for other sites ofc.

## Installing

I am working on getting the extension published to the respective storefronts, for now you will have to refer to the instructions for [manually installing](docs/MANUALLY_INSTALLING.md) ❤️

## Requirements

- Node.js 20 or newer
- npm
- A C++17 compiler and CMake 3.15 or newer for the Jsonnet native module. On Windows, install Visual Studio Build Tools with **Desktop development with C++**, the Windows SDK, and CMake tools.

Install dependencies:

```sh
npm install
```

The Firefox manifest declares `data_collection_permissions.required` as `["none"]`; the current extension does not transmit collected data outside the browser.

## Build tasks (because I forgot to add a list task)

Jake is the primary task runner (old ik.). Build all browser packages or a single target:

```sh
npm run build
npm run build:chromium
npm run build:edge
npm run build:firefox
npm run lint
npm run lint:fix
npm run verify
npm run clean
npm run test
npm run test:coverage
```
