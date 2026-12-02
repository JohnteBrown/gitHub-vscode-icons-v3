## GitHub releases

Pushing a tag matching `v*` starts the release workflow. It runs `npm install`, builds all three browser distributions, creates `dist/chromium.zip`, `dist/edge.zip`, and `dist/firefox.zip`, then publishes them as release assets with GitHub-generated notes for the commits since the prior release.
