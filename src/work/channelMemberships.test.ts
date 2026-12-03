import assert from 'node:assert/strict';
import { buildChannelMemberships } from './channelMemberships';

assert.deepEqual(
  buildChannelMemberships('channel-1', 'user-1', []),
  [{ channel_id: 'channel-1', user_id: 'user-1', role: 'owner' }],
);

assert.deepEqual(
  buildChannelMemberships('channel-1', 'user-1', [{ id: 'user-1' }, { id: 'user-2' }]),
  [
    { channel_id: 'channel-1', user_id: 'user-1', role: 'owner' },
    { channel_id: 'channel-1', user_id: 'user-2', role: 'member' },
  ],
);

console.log('channelMemberships tests passed');
