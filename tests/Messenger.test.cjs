describe('extension messaging', () => {
  let messenger;
  let chromeApi;

  beforeEach(() => {
    chromeApi = {
      runtime: {
        lastError: undefined,
        sendMessage: jest.fn(),
        onMessage: {
          addListener: jest.fn(),
        },
      },
    };
    global.chrome = chromeApi;
    jest.resetModules();
    messenger = require('../src/packages/common/Messenger.ts');
  });

  afterEach(() => {
    delete global.chrome;
  });

  test('resolves with the runtime message response', async () => {
    const response = { version: '1.0' };
    chromeApi.runtime.sendMessage.mockImplementation((message, callback) => callback(response));

    await expect(messenger.sendMessage({ type: 'STORAGE_GET' })).resolves.toBe(response);
    expect(chromeApi.runtime.sendMessage).toHaveBeenCalledWith(
      { type: 'STORAGE_GET' },
      expect.any(Function),
    );
  });

  test('rejects when the runtime reports a message error', async () => {
    chromeApi.runtime.lastError = { message: 'Extension context invalidated.' };
    chromeApi.runtime.sendMessage.mockImplementation((message, callback) => callback(undefined));

    await expect(messenger.sendMessage({ type: 'STORAGE_GET' })).rejects.toThrow(
      'Extension context invalidated.',
    );
  });

  test('registers a listener and keeps the response channel open', () => {
    const callback = jest.fn();
    let registeredListener;
    chromeApi.runtime.onMessage.addListener.mockImplementation((listener) => {
      registeredListener = listener;
    });

    messenger.onMessage(callback);

    const message = { type: 'STORAGE_GET' };
    const sender = { id: 'extension-id' };
    const sendResponse = jest.fn();
    expect(registeredListener(message, sender, sendResponse)).toBe(true);
    expect(callback).toHaveBeenCalledWith(message, sender, sendResponse);
  });
});
