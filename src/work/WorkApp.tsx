import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Bot,
  FileText,
  Hash,
  History,
  Lock,
  Mail,
  Paperclip,
  Pencil,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import './WorkApp.css';
import { getMessageDisplayText, sampleWorkspace } from './workData';
import { getMagicLinkRedirectUrl } from './supabaseConfig';
import { isSupabaseConfigured, supabase } from './supabaseClient';
import { archiveChannel, createChannel, loadWorkspace, sendMessage, subscribeToMessages, updateChannel } from './workRepository';
import type { WorkWorkspace } from './workTypes';

function formatTime(value: string): string {
  return new Intl.DateTimeFormat('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

type ChannelManagerProps = {
  channelName: string;
  channelDescription: string;
  channelAiEnabled: boolean;
  setChannelName: (value: string) => void;
  setChannelDescription: (value: string) => void;
  setChannelAiEnabled: (value: boolean) => void;
  onCreate: () => void;
  onLoad: () => void;
  onSave: () => void;
  onArchive: () => void;
};

function ChannelManager({
  channelName,
  channelDescription,
  channelAiEnabled,
  setChannelName,
  setChannelDescription,
  setChannelAiEnabled,
  onCreate,
  onLoad,
  onSave,
  onArchive,
}: ChannelManagerProps) {
  return (
    <div className="work-form-stack">
      <input
        className="work-auth-input"
        value={channelName}
        placeholder="Channel name"
        aria-label="Channel name"
        onChange={(event) => setChannelName(event.target.value)}
      />
      <textarea
        className="work-auth-input work-textarea"
        value={channelDescription}
        placeholder="Channel description"
        aria-label="Channel description"
        onChange={(event) => setChannelDescription(event.target.value)}
      />
      <label className="work-check-row">
        <input
          type="checkbox"
          checked={channelAiEnabled}
          onChange={(event) => setChannelAiEnabled(event.target.checked)}
        />
        AI summary allowed
      </label>
      <div className="work-button-row">
        <button className="work-primary-button" type="button" onClick={onCreate}>
          <Plus size={16} />
          Create
        </button>
        <button className="work-secondary-button" type="button" onClick={onLoad}>
          <Pencil size={16} />
          Load
        </button>
        <button className="work-secondary-button" type="button" onClick={onSave}>
          Save
        </button>
        <button className="work-danger-button" type="button" onClick={onArchive}>
          <Trash2 size={16} />
          Archive
        </button>
      </div>
      <p>Archive hides the channel. Messages remain stored for audit and analysis.</p>
    </div>
  );
}

export default function WorkApp() {
  const [email, setEmail] = useState('');
  const [isPreviewAuthed, setPreviewAuthed] = useState(false);
  const [authMessage, setAuthMessage] = useState('');
  const [workspace, setWorkspace] = useState<WorkWorkspace>(sampleWorkspace);
  const [activeChannelId, setActiveChannelId] = useState(sampleWorkspace.channels[0]?.id ?? '');
  const [currentUserId, setCurrentUserId] = useState(sampleWorkspace.users[0]?.id ?? '');
  const [messageDraft, setMessageDraft] = useState('');
  const [channelName, setChannelName] = useState('');
  const [channelDescription, setChannelDescription] = useState('');
  const [channelAiEnabled, setChannelAiEnabled] = useState(false);
  const [isLoadingWorkspace, setLoadingWorkspace] = useState(false);

  const activeChannel = workspace.channels.find((channel) => channel.id === activeChannelId) ?? workspace.channels[0];
  const activeMessages = activeChannel ? workspace.messages.filter((message) => message.channelId === activeChannel.id) : [];
  const activeSummary = activeChannel ? workspace.summaries.find((summary) => summary.channelId === activeChannel.id) : null;

  const usersById = useMemo(
    () => new Map(workspace.users.map((user) => [user.id, user])),
    [workspace.users],
  );
  const currentUser = usersById.get(currentUserId);
  const canManageChannels = true;

  async function refreshWorkspace(): Promise<WorkWorkspace | null> {
    if (!isSupabaseConfigured) return null;

    setLoadingWorkspace(true);
    try {
      const nextWorkspace = await loadWorkspace();
      setWorkspace(nextWorkspace);
      setActiveChannelId((current) => current || nextWorkspace.channels[0]?.id || '');
      return nextWorkspace;
    } catch (error) {
      setAuthMessage(error instanceof Error ? error.message : 'Workspace load failed');
      return null;
    } finally {
      setLoadingWorkspace(false);
    }
  }

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setPreviewAuthed(true);
        setCurrentUserId(data.session.user.id);
        void refreshWorkspace();
      }
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setPreviewAuthed(true);
        setCurrentUserId(session.user.id);
        void refreshWorkspace();
      }
    });

    const messageChannel = subscribeToMessages(() => {
      void refreshWorkspace();
    });

    return () => {
      authListener.subscription.unsubscribe();
      if (messageChannel) {
        void supabase.removeChannel(messageChannel);
      }
    };
  }, []);

  async function handleAuthSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isSupabaseConfigured || !supabase) {
      setPreviewAuthed(true);
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: getMagicLinkRedirectUrl(window.location, {
          VITE_WORK_APP_URL: import.meta.env.VITE_WORK_APP_URL,
        }),
      },
    });

    if (error) {
      setAuthMessage(error.message);
      return;
    }

    setAuthMessage('Magic link를 보냈습니다. 이메일에서 링크를 열어주세요.');
  }

  async function handleSendMessage() {
    const body = messageDraft.trim();
    if (!body || !activeChannel) return;

    if (!isSupabaseConfigured) {
      setWorkspace((current) => ({
        ...current,
        messages: [
          ...current.messages,
          {
            id: `preview-${Date.now()}`,
            channelId: activeChannel.id,
            authorId: currentUserId,
            body,
            createdAt: new Date().toISOString(),
            updatedAt: null,
            deletedAt: null,
            deletedBy: null,
            attachments: [],
          },
        ],
      }));
      setMessageDraft('');
      return;
    }

    try {
      await sendMessage(activeChannel.id, currentUserId, body);
      setMessageDraft('');
      await refreshWorkspace();
    } catch (error) {
      setAuthMessage(error instanceof Error ? error.message : 'Message send failed');
    }
  }

  function syncActiveChannelForm() {
    if (!activeChannel) return;
    setChannelName(activeChannel.name);
    setChannelDescription(activeChannel.description);
    setChannelAiEnabled(activeChannel.aiEnabled);
  }

  async function handleCreateChannel() {
    const name = channelName.trim();
    if (!name) return;

    if (!isSupabaseConfigured) {
      const id = `preview-channel-${Date.now()}`;
      setWorkspace((current) => ({
        ...current,
        channels: [
          ...current.channels,
          {
            id,
            name,
            description: channelDescription.trim(),
            visibility: 'private',
            memberIds: current.users.map((user) => user.id),
            unreadCount: 0,
            aiEnabled: channelAiEnabled,
          },
        ],
      }));
      setActiveChannelId(id);
      return;
    }

    try {
      const channelId = await createChannel({
        name,
        description: channelDescription.trim(),
        aiEnabled: channelAiEnabled,
        currentUserId,
      });
      setChannelName('');
      setChannelDescription('');
      setChannelAiEnabled(false);
      await refreshWorkspace();
      setActiveChannelId(channelId);
      setAuthMessage(`Channel created: ${name}`);
    } catch (error) {
      setAuthMessage(error instanceof Error ? error.message : 'Channel create failed');
    }
  }

  async function handleUpdateChannel() {
    if (!activeChannel) return;
    const name = channelName.trim();
    if (!name) return;

    if (!isSupabaseConfigured) {
      setWorkspace((current) => ({
        ...current,
        channels: current.channels.map((channel) =>
          channel.id === activeChannel.id
            ? {
                ...channel,
                name,
                description: channelDescription.trim(),
                aiEnabled: channelAiEnabled,
              }
            : channel,
        ),
      }));
      return;
    }

    try {
      await updateChannel({
        channelId: activeChannel.id,
        name,
        description: channelDescription.trim(),
        aiEnabled: channelAiEnabled,
      });
      await refreshWorkspace();
      setAuthMessage(`Channel saved: ${name}`);
    } catch (error) {
      setAuthMessage(error instanceof Error ? error.message : 'Channel update failed');
    }
  }

  async function handleArchiveChannel() {
    if (!activeChannel) return;
    const confirmed = window.confirm(`Archive #${activeChannel.name}? Messages stay in the database.`);
    if (!confirmed) return;

    if (!isSupabaseConfigured) {
      setWorkspace((current) => {
        const channels = current.channels.filter((channel) => channel.id !== activeChannel.id);
        return { ...current, channels };
      });
      setActiveChannelId(workspace.channels.find((channel) => channel.id !== activeChannel.id)?.id ?? '');
      return;
    }

    try {
      await archiveChannel(activeChannel.id, currentUserId);
      const nextWorkspace = await refreshWorkspace();
      setActiveChannelId(nextWorkspace?.channels.find((channel) => channel.id !== activeChannel.id)?.id ?? '');
      setAuthMessage(`Channel archived: ${activeChannel.name}`);
    } catch (error) {
      setAuthMessage(error instanceof Error ? error.message : 'Channel archive failed');
    }
  }

  if (!isPreviewAuthed) {
    return (
      <main className="work-app work-auth">
        <section className="work-auth-box" aria-labelledby="work-auth-title">
          <div className="work-logo" aria-hidden="true">LW</div>
          <h1 id="work-auth-title">Lab Rework 내부 메신저</h1>
          <p>
            MVP는 이메일 magic link 방식으로 시작합니다. 실제 배포에서는 초대된 이메일만
            Supabase Auth를 통과합니다.
          </p>
          <form
            className="work-auth-form"
            onSubmit={handleAuthSubmit}
          >
            <input
              className="work-auth-input"
              type="email"
              value={email}
              placeholder="name@company.com"
              aria-label="이메일"
              onChange={(event) => setEmail(event.target.value)}
            />
            <button className="work-primary-button" type="submit">
              <Mail size={18} />
              {isSupabaseConfigured ? 'Magic link 보내기' : 'Magic link 미리보기'}
            </button>
          </form>
          {authMessage && <div className="work-auth-note">{authMessage}</div>}
          <div className="work-auth-note">
            F12 차단 대신 secret 미노출, RLS, private storage, signed URL로 보호합니다.
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="work-app">
      <div className="work-shell">
        <nav className="work-rail" aria-label="Workspace">
          <div className="work-logo">LW</div>
          <button className="work-rail-button active" type="button" title="채널">
            <Hash size={20} />
          </button>
          <button className="work-rail-button" type="button" title="검색">
            <Search size={20} />
          </button>
          <button className="work-rail-button" type="button" title="AI 요약">
            <Bot size={20} />
          </button>
          <button className="work-rail-button" type="button" title="보안">
            <ShieldCheck size={20} />
          </button>
        </nav>

        <aside className="work-sidebar" aria-label="Channels">
          <h2 className="work-title">Work</h2>
          <p className="work-subtitle">15명 이하 사내 MVP</p>

          <div className="work-section-label">Channels</div>
          {canManageChannels && (
            <button
              className="work-channel-button"
              type="button"
              onClick={() => {
                setChannelName('');
                setChannelDescription('');
                setChannelAiEnabled(false);
              }}
            >
              <span className="work-channel-row">
                <span><Plus size={14} /> New channel</span>
              </span>
            </button>
          )}
          {workspace.channels.map((channel) => (
            <button
              className={`work-channel-button ${channel.id === activeChannel.id ? 'active' : ''}`}
              key={channel.id}
              type="button"
              onClick={() => setActiveChannelId(channel.id)}
            >
              <span className="work-channel-row">
                <span># {channel.name}</span>
              </span>
              <span className="work-channel-description">{channel.description}</span>
            </button>
          ))}

          <div className="work-section-label">Security</div>
          <div className="work-pill-row">
            <span className="work-pill"><Lock size={14} /> RLS required</span>
            <span className="work-pill"><FileText size={14} /> Private files</span>
          </div>
          {canManageChannels && (
            <section className="work-card work-mobile-manager">
              <h3><Pencil size={16} /> Channel manager</h3>
              <ChannelManager
                channelName={channelName}
                channelDescription={channelDescription}
                channelAiEnabled={channelAiEnabled}
                setChannelName={setChannelName}
                setChannelDescription={setChannelDescription}
                setChannelAiEnabled={setChannelAiEnabled}
                onCreate={() => void handleCreateChannel()}
                onLoad={syncActiveChannelForm}
                onSave={() => void handleUpdateChannel()}
                onArchive={() => void handleArchiveChannel()}
              />
            </section>
          )}
        </aside>

        <section className="work-main" aria-label="Messages">
          <header className="work-topbar">
            <div>
              <h1 className="work-title"># {activeChannel?.name ?? '채널 없음'}</h1>
              <p className="work-subtitle">
                {isLoadingWorkspace ? 'Supabase에서 workspace를 불러오는 중입니다.' : activeChannel?.description}
              </p>
              {authMessage && <p className="work-status-message">{authMessage}</p>}
            </div>
            <div className="work-pill-row" aria-label="Channel status">
              <span className="work-pill"><Users size={14} /> {activeChannel?.memberIds.length ?? 0} members</span>
              <span className="work-pill"><Bot size={14} /> AI {activeChannel?.aiEnabled ? '허용' : '꺼짐'}</span>
              <span className="work-pill"><Lock size={14} /> {activeChannel?.visibility ?? 'private'}</span>
            </div>
          </header>

          <div className="work-messages">
            {activeMessages.map((message) => {
              const author = usersById.get(message.authorId);
              return (
                <article
                  className={`work-message ${message.deletedAt ? 'deleted' : ''}`}
                  key={message.id}
                >
                  <div className="work-avatar" aria-hidden="true">
                    {author?.avatarInitials ?? '??'}
                  </div>
                  <div>
                    <div className="work-message-meta">
                      <span className="work-message-author">{author?.name ?? 'Unknown'}</span>
                      <span>{formatTime(message.createdAt)}</span>
                      {message.updatedAt && <span>수정됨</span>}
                      {message.deletedAt && <span>soft delete 기록됨</span>}
                    </div>
                    <p className="work-message-body">{getMessageDisplayText(message)}</p>
                    {message.attachments.map((attachment) => (
                      <div className="work-attachment" key={attachment.id}>
                        <Paperclip size={15} />
                        <span>{attachment.fileName}</span>
                        <span>{attachment.sizeLabel}</span>
                        <Lock size={14} />
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <footer className="work-composer">
            <div className="work-composer-box">
              <button className="work-icon-button" type="button" title="파일 첨부">
                <Paperclip size={18} />
              </button>
              <input
                className="work-composer-input"
                value={messageDraft}
                placeholder={activeChannel ? `#${activeChannel.name}에 메시지 보내기` : '채널을 먼저 선택하세요'}
                aria-label="메시지"
                onChange={(event) => setMessageDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    void handleSendMessage();
                  }
                }}
              />
              <button className="work-send-button" type="button" onClick={() => void handleSendMessage()}>
                <Send size={17} />
                <span>전송</span>
              </button>
            </div>
          </footer>
        </section>

        <aside className="work-detail" aria-label="Workspace details">
          <header className="work-panel-header">
            <h2 className="work-title">운영 패널</h2>
            <p className="work-subtitle">파일, 감사 로그, AI 요약</p>
          </header>
          <div className="work-detail-content">
            {canManageChannels && (
              <section className="work-card">
                <h3><Pencil size={16} /> Channel manager</h3>
                <ChannelManager
                  channelName={channelName}
                  channelDescription={channelDescription}
                  channelAiEnabled={channelAiEnabled}
                  setChannelName={setChannelName}
                  setChannelDescription={setChannelDescription}
                  setChannelAiEnabled={setChannelAiEnabled}
                  onCreate={() => void handleCreateChannel()}
                  onLoad={syncActiveChannelForm}
                  onSave={() => void handleUpdateChannel()}
                  onArchive={() => void handleArchiveChannel()}
                />
              </section>
            )}
            <section className="work-card">
              <h3><FileText size={16} /> 파일 정책</h3>
              <p>Supabase private bucket에 저장하고, 다운로드는 짧은 signed URL로만 엽니다.</p>
            </section>
            <section className="work-card">
              <h3><History size={16} /> 감사 로그</h3>
              <ul className="work-list">
                {workspace.auditEvents.map((event) => (
                  <li key={event.id}>
                    {event.action} / {event.target}
                  </li>
                ))}
              </ul>
            </section>
            <section className="work-card">
              <h3><Bot size={16} /> AI 요약 준비</h3>
              {activeSummary ? (
                <>
                  <p><strong>{activeSummary.periodLabel}</strong></p>
                  <p>{activeSummary.summary}</p>
                  <p>{activeSummary.riskNote}</p>
                  <p>{activeSummary.nextAction}</p>
                </>
              ) : (
                <p>이 채널은 아직 요약이 없습니다.</p>
              )}
            </section>
          </div>
        </aside>
      </div>
    </main>
  );
}
