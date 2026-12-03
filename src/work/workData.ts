import type { WorkMessage, WorkWorkspace } from './workTypes';

export type WorkLocation = Pick<Location, 'hostname' | 'pathname'> & Partial<Pick<Location, 'hash'>>;

export function isWorkAppLocation(location: WorkLocation): boolean {
  return (
    location.hostname === 'work.labrework.com' ||
    location.pathname.startsWith('/work') ||
    Boolean(location.hash?.includes('access_token='))
  );
}

export function getMessageDisplayText(message: WorkMessage): string {
  if (message.deletedAt) {
    return '삭제된 메시지입니다.';
  }

  return message.body;
}

export const sampleWorkspace: WorkWorkspace = {
  users: [
    {
      id: 'u-kihyun',
      name: 'Kihyun',
      email: 'kingnation@naver.com',
      role: 'admin',
      avatarInitials: 'KH',
      status: 'online',
    },
    {
      id: 'u-jiyoon',
      name: 'Jiyoon',
      email: 'jiyoon@example.com',
      role: 'member',
      avatarInitials: 'JY',
      status: 'focus',
    },
    {
      id: 'u-ops',
      name: 'Ops Lead',
      email: 'ops@example.com',
      role: 'member',
      avatarInitials: 'OP',
      status: 'away',
    },
  ],
  channels: [
    {
      id: 'ops',
      name: '운영',
      description: '일정, 파일, 내부 공지와 운영 이슈를 모읍니다.',
      visibility: 'private',
      memberIds: ['u-kihyun', 'u-jiyoon', 'u-ops'],
      unreadCount: 0,
      aiEnabled: true,
    },
    {
      id: 'ai-lab',
      name: 'AI 분석',
      description: '월별/분기별 대화 분석과 에이전트 실험을 다룹니다.',
      visibility: 'private',
      memberIds: ['u-kihyun', 'u-jiyoon'],
      unreadCount: 0,
      aiEnabled: true,
    },
    {
      id: 'field',
      name: '현장 노트',
      description: '교육 현장 기록과 회고를 쌓는 채널입니다.',
      visibility: 'private',
      memberIds: ['u-kihyun', 'u-ops'],
      unreadCount: 0,
      aiEnabled: false,
    },
  ],
  messages: [
    {
      id: 'm-1',
      channelId: 'ops',
      authorId: 'u-kihyun',
      body: 'MVP는 채널 중심으로 먼저 열고, DM은 다음 단계에서 붙이겠습니다.',
      createdAt: '2026-06-11T09:00:00+09:00',
      updatedAt: null,
      deletedAt: null,
      deletedBy: null,
      attachments: [],
    },
    {
      id: 'm-2',
      channelId: 'ops',
      authorId: 'u-jiyoon',
      body: '파일은 Supabase private bucket으로 시작하고, 메타데이터에는 provider를 남기는 방향 좋습니다.',
      createdAt: '2026-06-11T09:08:00+09:00',
      updatedAt: '2026-06-11T09:12:00+09:00',
      deletedAt: null,
      deletedBy: null,
      attachments: [
        {
          id: 'a-1',
          messageId: 'm-2',
          fileName: 'mvp-security-checklist.pdf',
          sizeLabel: '812 KB',
          mimeType: 'application/pdf',
          storageProvider: 'supabase',
          isPrivate: true,
        },
      ],
    },
    {
      id: 'm-3',
      channelId: 'ops',
      authorId: 'u-ops',
      body: '이 메시지는 soft delete 감사 로그 확인용 샘플입니다.',
      createdAt: '2026-06-11T09:20:00+09:00',
      updatedAt: null,
      deletedAt: '2026-06-11T09:22:00+09:00',
      deletedBy: 'u-kihyun',
      attachments: [],
    },
  ],
  auditEvents: [
    {
      id: 'audit-1',
      action: 'magic_link_requested',
      actorId: 'u-kihyun',
      target: 'work.labrework.com',
      createdAt: '2026-06-11T08:55:00+09:00',
    },
    {
      id: 'audit-2',
      action: 'message_soft_deleted',
      actorId: 'u-kihyun',
      target: 'm-3',
      createdAt: '2026-06-11T09:22:00+09:00',
    },
    {
      id: 'audit-3',
      action: 'ai_summary_generated',
      actorId: 'u-kihyun',
      target: 'ops',
      createdAt: '2026-06-11T09:30:00+09:00',
    },
  ],
  summaries: [
    {
      channelId: 'ops',
      periodLabel: '2026년 6월 운영 채널',
      summary: 'MVP 범위는 로그인, 채널, 메시지, private 파일, 감사 로그, AI 요약 준비로 좁혔습니다.',
      riskNote: 'F12 차단 대신 secret 미노출, RLS, private bucket, signed URL을 보안 기준으로 둡니다.',
      nextAction: 'Supabase schema와 RLS 정책을 먼저 확정합니다.',
    },
  ],
};
