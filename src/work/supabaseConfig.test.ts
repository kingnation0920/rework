import assert from 'node:assert/strict';
import { getMagicLinkRedirectUrl, hasSupabaseConfig } from './supabaseConfig';

assert.equal(
  hasSupabaseConfig({
    VITE_SUPABASE_URL: 'https://example.supabase.co',
    VITE_SUPABASE_ANON_KEY: 'anon',
  }),
  true,
);

assert.equal(
  hasSupabaseConfig({
    VITE_SUPABASE_URL: 'https://example.supabase.co',
  }),
  false,
);

assert.equal(
  getMagicLinkRedirectUrl({
    origin: 'https://work.labrework.com',
    pathname: '/',
  }, {
    VITE_WORK_APP_URL: 'https://work.labrework.com/work',
  }),
  'https://work.labrework.com/work',
);

assert.equal(
  getMagicLinkRedirectUrl({
    origin: 'http://localhost:3000',
    pathname: '/work',
  }),
  'http://localhost:3000/work',
);

console.log('supabaseConfig tests passed');
