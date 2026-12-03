import assert from 'node:assert/strict';
import { getMessageDisplayText, isWorkAppLocation } from './workData';
import type { WorkMessage } from './workTypes';

assert.equal(
  isWorkAppLocation({ hostname: 'work.labrework.com', pathname: '/' }),
  true,
  'work subdomain should render the internal app',
);

assert.equal(
  isWorkAppLocation({ hostname: 'labrework.com', pathname: '/work' }),
  true,
  '/work should render the internal app',
);

assert.equal(
  isWorkAppLocation({ hostname: 'labrework.com', pathname: '/' }),
  false,
  'public root should keep rendering the public site',
);

assert.equal(
  isWorkAppLocation({ hostname: 'localhost', pathname: '/', hash: '#access_token=abc&type=signup' }),
  true,
  'auth callback hashes should render the internal app even when Supabase falls back to root',
);

const visibleMessage: WorkMessage = {
  id: 'm-visible',
  channelId: 'ops',
  authorId: 'u-kihyun',
  body: '분기 회고 자료를 이 방에 모읍니다.',
  createdAt: '2026-06-11T09:10:00+09:00',
  updatedAt: null,
  deletedAt: null,
  deletedBy: null,
  attachments: [],
};

const deletedMessage: WorkMessage = {
  ...visibleMessage,
  id: 'm-deleted',
  deletedAt: '2026-06-11T09:20:00+09:00',
  deletedBy: 'u-admin',
};

assert.equal(getMessageDisplayText(visibleMessage), visibleMessage.body);
assert.equal(getMessageDisplayText(deletedMessage), '삭제된 메시지입니다.');

console.log('workData tests passed');
