import test from 'node:test'
import assert from 'node:assert/strict'
import {youtubeEmbedUrl} from '../src/utils/video.mjs'

test('converts supported video links to embedded players', () => {
  assert.equal(youtubeEmbedUrl('https://www.youtube.com/watch?v=QPistcpGB8o&t=1s'), 'https://www.youtube.com/embed/QPistcpGB8o')
  assert.equal(youtubeEmbedUrl('https://youtu.be/QPistcpGB8o'), 'https://www.youtube.com/embed/QPistcpGB8o')
})

test('rejects invalid or untrusted links', () => {
  for (const value of ['bad', 'https://youtube.com.evil.test/watch?v=QPistcpGB8o', 'http://youtube.com/watch?v=QPistcpGB8o', 'https://youtube.com/watch?v=bad']) {
    assert.equal(youtubeEmbedUrl(value), null)
  }
})
