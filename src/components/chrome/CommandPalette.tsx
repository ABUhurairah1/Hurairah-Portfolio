import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projects } from '@/data/projects';
import { site, socials } from '@/data/site';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import './CommandPalette.css';

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  keywords: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Signature `⌘K` Command Palette replacing the template's 8-colour swatch
 * picker. Gives recruiters and clients instant navigation across projects,
 * sections, social profiles, and click-to-copy contact info.
 */
export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useLockBodyScroll(open);

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      group: 'Projects',
      label: p.title,
      hint: p.category,
      keywords: `${p.title} ${p.category} ${p.excerpt} ${p.tags?.join(' ') ?? ''}`.toLowerCase(),
      action: () => {
        navigate(`/projects/${p.slug}`);
        onClose();
      },
    }));

    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'Pages',
        label: 'Home',
        hint: '/',
        keywords: 'home start overview',
        action: () => {
          navigate('/');
          onClose();
        },
      },
      {
        id: 'nav-projects',
        group: 'Pages',
        label: 'All Projects',
        hint: '/projects',
        keywords: 'projects work portfolio showcase archive',
        action: () => {
          navigate('/projects');
          onClose();
        },
      },
      {
        id: 'nav-services',
        group: 'Pages',
        label: 'Services',
        hint: '/services',
        keywords: 'services ai rag voice django react',
        action: () => {
          navigate('/services');
          onClose();
        },
      },
      {
        id: 'nav-about',
        group: 'Pages',
        label: 'About & Experience',
        hint: '/about',
        keywords: 'about experience falconxoft bio education',
        action: () => {
          navigate('/about');
          onClose();
        },
      },
      {
        id: 'nav-contact',
        group: 'Pages',
        label: 'Start a Project / Contact',
        hint: '/contact',
        keywords: 'contact hire email book call whatsapp',
        action: () => {
          navigate('/contact');
          onClose();
        },
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: copied ? 'Email copied!' : `Copy email (${site.email})`,
        hint: 'Clipboard',
        keywords: 'email copy mail contact',
        action: () => {
          void navigator.clipboard?.writeText(site.email).then(() => {
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 650);
          });
        },
      },
      ...socials
        .filter((s) => s.url.startsWith('http'))
        .map((s) => ({
          id: `social-${s.label}`,
          group: 'Quick Actions',
          label: `Open ${s.label}`,
          hint: 'External',
          keywords: `${s.label.toLowerCase()} social profile`,
          action: () => {
            window.open(s.url, '_blank', 'noopener,noreferrer');
            onClose();
          },
        })),
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [copied, navigate, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setQuery('');
        setActiveIndex(0);
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        setQuery('');
        setActiveIndex(0);
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="cmd-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Quick command palette"
      >
        <div className="cmd-search-row">
          <span className="cmd-prompt" aria-hidden="true">
            &gt;
          </span>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search projects, AI systems, sections, or copy email..."
            aria-label="Search commands"
          />
          <button type="button" className="cmd-esc" onClick={handleClose} aria-label="Close">
            ESC
          </button>
        </div>

        <ul className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <li className="cmd-empty">No matching projects or commands for &ldquo;{query}&rdquo;.</li>
          ) : (
            filtered.map((item, index) => (
              <li key={item.id} role="option" aria-selected={index === activeIndex}>
                <button
                  type="button"
                  className={`cmd-item ${index === activeIndex ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => {
                    setQuery('');
                    setActiveIndex(0);
                    item.action();
                  }}
                >
                  <span className="cmd-item-label">{item.label}</span>
                  <span className="cmd-item-meta">
                    <span className="cmd-item-group">{item.group}</span>
                    <span className="cmd-item-hint">{item.hint}</span>
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
