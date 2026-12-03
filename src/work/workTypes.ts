export type WorkRole = 'admin' | 'member';

export type WorkUser = {
  id: string;
  name: string;
  email: string;
  role: WorkRole;
  avatarInitials: string;
  status: 'online' | 'focus' | 'away';
};

export type WorkChannel = {
  id: string;
  name: string;
  description: string;
  visibility: 'public' | 'private';
  memberIds: string[];
  unreadCount: number;
  aiEnabled: boolean;
};

export type WorkAttachment = {
  id: string;
  messageId: string;
  fileName: string;
  sizeLabel: string;
  mimeType: string;
  storageProvider: 'supabase' | 'google_drive';
  isPrivate: boolean;
};

export type WorkMessage = {
  id: string;
  channelId: string;
  authorId: string;
  body: string;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
  deletedBy: string | null;
  attachments: WorkAttachment[];
};

export type WorkAuditEvent = {
  id: string;
  action: string;
  actorId: string;
  target: string;
  createdAt: string;
};

export type WorkRoomSummary = {
  channelId: string;
  periodLabel: string;
  summary: string;
  riskNote: string;
  nextAction: string;
};

export type WorkWorkspace = {
  users: WorkUser[];
  channels: WorkChannel[];
  messages: WorkMessage[];
  auditEvents: WorkAuditEvent[];
  summaries: WorkRoomSummary[];
};
