describe('getHostData', () => {
  let getHostData;

  beforeAll(() => {
    ({ getHostData } = require('../src/packages/common/HostData.ts'));
  });

  test.each([
    ['bitbucket', 'Bitbucket', 'bitbucket-favicon.ico', 'bitbucket'],
    ['github', 'Github', 'github-favicon.ico', 'github'],
    ['githubgist', 'Github Gist', 'github-favicon.ico', 'gist.github'],
    ['gitlab', 'Gitlab', 'gitlab-favicon.ico', 'gitlab'],
    ['pastebin', 'Pastebin', 'pastebin-favicon.ico', 'pastebin'],
    ['sourceforge', 'Sourceforge', 'sourceforge-favicon.ico', 'sourceforge'],
  ])('returns metadata for %s', (key, fullName, favicon, host) => {
    expect(getHostData(key)).toEqual({ fullName, favicon, host });
  });

  test('returns undefined for an unsupported host', () => {
    expect(getHostData('unknown')).toBeUndefined();
  });
});
