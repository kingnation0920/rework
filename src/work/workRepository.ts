import type { RealtimeChannel } from '@supabase/supabase-js';
import { makeChannelSlug } from './channelHelpers';
import { buildChannelMemberships } from './channelMemberships';
import { supabase } from './supabaseClient';
import { getProfileDisplayName } from './userProfile';
import type { WorkAttachment, WorkChannel, WorkMessage, WorkRoomSummary, WorkWorkspace } from './workTypes';

type DbChannel = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  visibility: 'public' | 'private';
  ai_enabled: boolean;
  archived_at?: string | null;
};

type DbMessage = {
  id: string;
  channel_id: string;
  author_id: string;
  body: string;
  created_at: string;
  updated_at: string | null;
  deleted_at: string | null;
  deleted_by: string | null;
};

type DbProfile = {
  id: string;
  email: string;
  display_name: string;
  role: 'admin' | 'member';
};

function toChannel(channel: DbChannel): WorkChannel {
  return {
    id: channel.id,
    name: channel.name,
    description: channel.description ?? '',
    visibility: channel.visibility,
    memberIds: [],
    unreadCount: 0,
    aiEnabled: channel.ai_enabled,
  };
}

function toMessage(message: DbMessage, attachments: WorkAttachment[] = []): WorkMessage {
  return {
    id: message.id,
    channelId: message.channel_id,
    authorId: message.author_id,
    body: message.body,
    createdAt: message.created_at,
    updatedAt: message.updated_at,
    deletedAt: message.deleted_at,
    deletedBy: message.deleted_by,
    attachments,
  };
}

export async function loadWorkspace(): Promise<WorkWorkspace> {
  if (!supabase) {
    throw new Error('Supabase is not configured');
  }

  await ensureCurrentProfile();

  const [{ data: channels, error: channelsError }, { data: messages, error: messagesError }, { data: profiles, error: profilesError }] =
    await Promise.all([
      supabase
        .from('channels')
        .select('id, slug, name, description, visibility, ai_enabled, archived_at')
        .is('archived_at', null)
        .order('created_at'),
      supabase.from('messages').select('id, channel_id, author_id, body, created_at, updated_at, deleted_at, deleted_by').order('created_at'),
      supabase.from('profiles').select('id, email, display_name, role'),
    ]);

  if (channelsError) throw channelsError;
  if (messagesError) throw messagesError;
  if (profilesError) throw profilesError;

  return {
    channels: (channels ?? []).map(toChannel),
    messages: (messages ?? []).map((message) => toMessage(message)),
    users: (profiles ?? []).map((profile: DbProfile) => ({
      id: profile.id,
      name: profile.display_name,
      email: profile.email,
      role: profile.role,
      avatarInitials: profile.display_name.slice(0, 2).toUpperCase(),
      status: 'online',
    })),
    auditEvents: [],
    summaries: [] as WorkRoomSummary[],
  };
}

export async function ensureCurrentProfile(): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured');
  }

  const { error: rpcError } = await supabase.rpc('ensure_current_profile');
  if (!rpcError) {
    return;
  }

  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError) throw userError;

  const user = userData.user;
  if (!user?.email) {
    throw rpcError;
  }

  const { error: profileError } = await supabase.from('profiles').upsert({
    id: user.id,
    email: user.email,
    display_name: getProfileDisplayName(user.email),
    role: 'member',
  });

  if (profileError) {
    throw rpcError;
  }
}

export async function sendMessage(channelId: string, authorId: string, body: string): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured');
  }

  const { error } = await supabase.from('messages').insert({
    channel_id: channelId,
    author_id: authorId,
    body,
  });

  if (error) throw error;
}

export async function createChannel(input: {
  name: string;
  description: string;
  aiEnabled: boolean;
  currentUserId: string;
}): Promise<string> {
  if (!supabase) {
    throw new Error('Supabase is not configured');
  }

  await ensureCurrentProfile();

  const slug = makeChannelSlug(input.name, Date.now().toString(36));
  const { data: channel, error: channelError } = await supabase
    .from('channels')
    .insert({
      slug,
      name: input.name,
      description: input.description,
      visibility: 'private',
      ai_enabled: input.aiEnabled,
      created_by: input.currentUserId,
    })
    .select('id')
    .single();

  if (channelError) throw channelError;

  const { data: profiles, error: profilesError } = await supabase.from('profiles').select('id');
  if (profilesError) throw profilesError;

  const memberships = buildChannelMemberships(channel.id, input.currentUserId, profiles ?? []);

  if (memberships.length > 0) {
    const { error: membersError } = await supabase.from('channel_members').insert(memberships);
    if (membersError) throw membersError;
  }

  return channel.id;
}

export async function updateChannel(input: {
  channelId: string;
  name: string;
  description: string;
  aiEnabled: boolean;
}): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured');
  }

  const { error } = await supabase
    .from('channels')
    .update({
      name: input.name,
      description: input.description,
      ai_enabled: input.aiEnabled,
      updated_at: new Date().toISOString(),
    })
    .eq('id', input.channelId);

  if (error) throw error;
}

export async function archiveChannel(channelId: string, currentUserId: string): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase is not configured');
  }

  const { error: rpcError } = await supabase.rpc('archive_channel', {
    target_channel_id: channelId,
  });

  if (!rpcError) {
    return;
  }

  const { error } = await supabase
    .from('channels')
    .update({
      archived_at: new Date().toISOString(),
      archived_by: currentUserId,
      updated_at: new Date().toISOString(),
    })
    .eq('id', channelId);

  if (error) throw error;
}

export function subscribeToMessages(onChange: () => void): RealtimeChannel | null {
  if (!supabase) {
    return null;
  }

  return supabase
    .channel('work-messages')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, onChange)
    .subscribe();
}
