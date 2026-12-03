type ProfileId = {
  id: string;
};

export type ChannelMembershipInput = {
  channel_id: string;
  user_id: string;
  role: 'owner' | 'member';
};

export function buildChannelMemberships(
  channelId: string,
  currentUserId: string,
  profiles: ProfileId[],
): ChannelMembershipInput[] {
  const userIds = new Set([currentUserId, ...profiles.map((profile) => profile.id)]);

  return [...userIds].map((userId) => ({
    channel_id: channelId,
    user_id: userId,
    role: userId === currentUserId ? 'owner' : 'member',
  }));
}
