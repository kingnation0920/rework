import assert from 'node:assert/strict';
import { getProfileDisplayName } from './userProfile';

assert.equal(getProfileDisplayName('kingnation77@gmail.com'), 'kingnation77');
assert.equal(getProfileDisplayName(''), 'member');
assert.equal(getProfileDisplayName(undefined), 'member');

console.log('userProfile tests passed');
