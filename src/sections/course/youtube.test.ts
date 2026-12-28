import test from 'node:test';
import assert from 'node:assert/strict';

import { getYoutubeEmbedUrl } from './youtube';

const EMBED = 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ';

test('YouTube havolalari', () => {
  assert.equal(getYoutubeEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), EMBED);
  assert.equal(getYoutubeEmbedUrl('https://youtu.be/dQw4w9WgXcQ?t=90s'), `${EMBED}?start=90`);
});

test('boshqa saytlar embed qilinmaydi', () => {
  assert.equal(getYoutubeEmbedUrl('https://evil.com/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(getYoutubeEmbedUrl('https://www.youtube.com/playlist?list=abc'), null);
});
