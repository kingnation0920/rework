import assert from 'node:assert/strict';
import { makeChannelSlug } from './channelHelpers';

assert.equal(makeChannelSlug('운영 회의'), 'channel');
assert.equal(makeChannelSlug('AI Lab 2026'), 'ai-lab-2026');
assert.equal(makeChannelSlug('   '), 'channel');
assert.match(makeChannelSlug('New Channel', '12345'), /^new-channel-12345$/);

console.log('channelHelpers tests passed');
