import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  FileText,
  Lock,
  Mail,
  Moon,
  Sparkles,
  Sun,
  UserPlus,
} from 'lucide-react';
import { NotionUser } from '../../types/notion';

interface LoginPageProps {
  users: NotionUser[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onLoginUser: (userId: string) => void;
  onCreateAndLogin: (name: string, email: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  users,
  theme,
  onToggleTheme,
  onLoginUser,
  onCreateAndLogin,
}) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [isNewAccount, setIsNewAccount] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    const existing = users.find((u) => u.email.toLowerCase() === trimmedEmail);
    if (existing) {
      onLoginUser(existing.id);
      return;
    }

    const displayName =
      name.trim() ||
      trimmedEmail
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

    onCreateAndLogin(displayName, trimmedEmail);
  };

  const handleQuickProvider = (provider: 'Google' | 'GitHub') => {
    const demoEmail =
      provider === 'Google' ? 'workspace@blogdee.com' : 'dev@blogdee.com';
    const existing = users.find((u) => u.email.toLowerCase() === demoEmail);
    if (existing) {
      onLoginUser(existing.id);
    } else {
      onCreateAndLogin(`BlogDee ${provider} User`, demoEmail);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[var(--notion-bg)] text-[var(--notion-text)] transition-colors duration-150">
      {/* Minimal Notion-style Top Navigation */}
      <header className="w-full px-6 py-4 flex items-center justify-between border-b border-[var(--notion-border)]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-[var(--notion-text)] text-[var(--notion-bg)] flex items-center justify-center font-serif font-bold text-lg shadow-sm">
            B
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm leading-tight tracking-tight">
              BlogDee Notes
            </span>
            <span className="text-[11px] text-[var(--notion-text-muted)] leading-tight">
              Connected Workspace
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-[var(--notion-border)] hover:bg-[var(--notion-hover)] transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </header>

      {/* Main Centered Auth Container */}
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-[400px] space-y-6">
          {/* Heading */}
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight">
              Think it. Make it.
            </h1>
            <p className="text-sm text-[var(--notion-text-muted)]">
              Log in to your BlogDee Notes workspace
            </p>
          </div>

          {/* Quick SSO-style Workspace Buttons */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => handleQuickProvider('Google')}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-md border border-[var(--notion-border)] bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] text-sm font-medium transition-colors shadow-xs cursor-pointer"
            >
              <span className="text-base leading-none">G</span>
              <span>Continue with Google</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickProvider('GitHub')}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-md border border-[var(--notion-border)] bg-[var(--notion-card)] hover:bg-[var(--notion-hover)] text-sm font-medium transition-colors shadow-xs cursor-pointer"
            >
              <span className="text-base leading-none">⌘</span>
              <span>Continue with GitHub</span>
            </button>
          </div>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-[var(--notion-border)]" />
            <span className="mx-3 text-[11px] uppercase tracking-wider text-[var(--notion-text-muted)]">
              or continue with email
            </span>
            <div className="flex-grow border-t border-[var(--notion-border)]" />
          </div>

          {/* Email Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {isNewAccount && (
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[var(--notion-text-muted)]">
                  Full name
                </label>
                <div className="relative">
                  <UserPlus
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--notion-text-muted)]"
                  />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your display name..."
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-[var(--notion-border)] bg-[var(--notion-bg)] focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[var(--notion-text-muted)]">
                Work email
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--notion-text-muted)]"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@blogdee.com"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-[var(--notion-border)] bg-[var(--notion-bg)] focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[var(--notion-text-muted)]">
                Workspace passcode (optional for local demo)
              </label>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--notion-text-muted)]"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-[var(--notion-border)] bg-[var(--notion-bg)] focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-500 font-medium">{error}</p>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors cursor-pointer shadow-xs"
            >
              <span>{isNewAccount ? 'Create workspace account' : 'Continue'}</span>
              <ArrowRight size={15} />
            </button>
          </form>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsNewAccount((prev) => !prev)}
              className="text-xs text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] underline underline-offset-4 cursor-pointer"
            >
              {isNewAccount
                ? 'Already have a workspace profile? Sign in'
                : 'New to BlogDee Notes? Create a profile'}
            </button>
          </div>

          {/* Quick Workspace Profiles */}
          {users.length > 0 && (
            <div className="pt-3 border-t border-[var(--notion-border)] space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--notion-text-muted)]">
                Quick switch workspace profile
              </p>
              <div className="grid grid-cols-2 gap-2">
                {users.slice(0, 4).map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => onLoginUser(u.id)}
                    className="flex items-center gap-2 p-2 rounded-md border border-[var(--notion-border)] hover:bg-[var(--notion-hover)] text-left transition-colors cursor-pointer"
                  >
                    <span className="text-base shrink-0">{u.avatar}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-medium truncate">
                        {u.name}
                      </div>
                      <div className="text-[10px] text-[var(--notion-text-muted)] truncate">
                        {u.role}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Capability Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-[var(--notion-text-muted)]">
            <span className="inline-flex items-center gap-1">
              <FileText size={12} /> Block Editor
            </span>
            <span className="inline-flex items-center gap-1">
              <Database size={12} /> Kanban &amp; Tables
            </span>
            <span className="inline-flex items-center gap-1">
              <Sparkles size={12} /> AI Assistant
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 size={12} /> Local-First
            </span>
          </div>
        </div>
      </main>
    </div>
  );
};
