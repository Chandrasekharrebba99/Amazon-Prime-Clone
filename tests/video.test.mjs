import test from 'node:test'
import assert from 'node:assert/strict'
import {youtubeEmbedUrl, scrollBounds} from '../src/utils/video.mjs'

test('converts supported video links to embedded players', () => {
  assert.equal(youtubeEmbedUrl('https://www.youtube.com/watch?v=QPistcpGB8o&t=1s'), 'https://www.youtube.com/embed/QPistcpGB8o')
  assert.equal(youtubeEmbedUrl('https://youtu.be/QPistcpGB8o'), 'https://www.youtube.com/embed/QPistcpGB8o')
})

test('rejects invalid or untrusted links', () => {
  for (const value of ['bad', 'https://youtube.com.evil.test/watch?v=QPistcpGB8o', 'http://youtube.com/watch?v=QPistcpGB8o', 'https://youtube.com/watch?v=bad']) {
    assert.equal(youtubeEmbedUrl(value), null)
  }
})

test('disables controls at scroll boundaries and when all videos fit', () => {
  assert.deepEqual(scrollBounds(0, 100, 80), {canPrevious: false, canNext: false})
  assert.deepEqual(scrollBounds(0, 100, 300), {canPrevious: false, canNext: true})
  assert.deepEqual(scrollBounds(200, 100, 300), {canPrevious: true, canNext: false})
})
