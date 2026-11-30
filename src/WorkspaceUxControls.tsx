import React, { useEffect, useRef, useState } from 'react';
import { Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import './WorkspaceUxControls.css';

const COLLAPSE_KEY = 'campussign-workspace-sidebar-collapsed';

type WorkspaceUxControlsProps = { drawerId?: string; label?: string };

/** Responsive navigation controls shared by Student and Admin workspaces. */
export default function WorkspaceUxControls({
  drawerId = 'workspace-navigation-drawer',
  label = 'Workspace navigation',
}: WorkspaceUxControlsProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const anchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      setCollapsed(window.localStorage.getItem(COLLAPSE_KEY) === 'true');
    } catch {
      setCollapsed(false);
    }
  }, []);

  const getShell = () => {
    const anchor = anchorRef.current;
    const directShell = anchor?.closest<HTMLElement>('.cs-workspace-layout-shell');
    if (directShell) return directShell;
    const host = anchor?.closest<HTMLElement>('.cs-admin-workspace, .cs-student-account');
    return host?.querySelector<HTMLElement>('.cs-workspace-layout-shell') ?? null;
  };

  useEffect(() => {
    const shell = getShell();
    if (!shell) return;
    const host = shell.closest<HTMLElement>('.cs-admin-workspace, .cs-student-account') ?? shell;
    const drawer = shell.querySelector<HTMLElement>('.cs-workspace-sidebar, .cs-student-sidebar');
    if (!drawer) return;
    drawer.id = drawerId;
    shell.classList.toggle('cs-workspace-mobile-open', mobileOpen);
    shell.classList.toggle('cs-workspace-collapsed', collapsed);
    host.classList.toggle('cs-workspace-mobile-open', mobileOpen);
    host.classList.toggle('cs-workspace-collapsed', collapsed);
    if (mobileOpen) {
      document.body.classList.add('cs-workspace-scroll-locked');
      drawer.setAttribute('role', 'dialog');
      drawer.setAttribute('aria-modal', 'true');
      drawer.setAttribute('aria-label', label);
      window.requestAnimationFrame(() => {
        drawer.querySelector<HTMLElement>('button:not([disabled]), a[href]')?.focus();
      });
    } else {
      document.body.classList.remove('cs-workspace-scroll-locked');
      drawer.removeAttribute('role');
      drawer.removeAttribute('aria-modal');
      drawer.removeAttribute('aria-label');
      if (drawer.contains(document.activeElement)) triggerRef.current?.focus();
    }
    return () => {
      document.body.classList.remove('cs-workspace-scroll-locked');
      drawer.removeAttribute('role');
      drawer.removeAttribute('aria-modal');
      drawer.removeAttribute('aria-label');
    };
  }, [mobileOpen, collapsed, drawerId, label]);

  useEffect(() => {
    if (!mobileOpen) return;
    const shell = getShell();
    const drawer = shell?.querySelector<HTMLElement>('.cs-workspace-sidebar, .cs-student-sidebar');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !drawer) return;
      const items = Array.from(drawer.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter(item => item.offsetParent !== null);
      if (!items.length) { event.preventDefault(); drawer.focus(); return; }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const shell = getShell();
    const onPointerDown = (event: PointerEvent) => {
      const drawer = shell?.querySelector('.cs-workspace-sidebar, .cs-student-sidebar');
      if (drawer && !drawer.contains(event.target as Node) && !anchorRef.current?.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const shell = getShell();
    const closeOnNavigate = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest('.cs-workspace-sidebar nav button, .cs-student-sidebar nav button')) {
        setMobileOpen(false);
      }
    };
    shell?.addEventListener('click', closeOnNavigate);
    return () => shell?.removeEventListener('click', closeOnNavigate);
  }, [mobileOpen]);

  const toggleCollapsed = () => {
    setCollapsed(current => {
      const next = !current;
      try {
        window.localStorage.setItem(COLLAPSE_KEY, String(next));
      } catch {
        // The layout still works for this session when storage is unavailable.
      }
      return next;
    });
  };

  return (
    <div ref={anchorRef} className="cs-workspace-controls" aria-label="Workspace layout controls">
      <button
        ref={triggerRef}
        type="button"
        className="cs-workspace-menu-toggle"
        aria-controls={drawerId}
        aria-expanded={mobileOpen}
        aria-label={mobileOpen ? 'Close workspace navigation' : 'Open workspace navigation'}
        onClick={() => setMobileOpen(value => !value)}
      >
        {mobileOpen ? <PanelLeftClose size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        <span className="cs-workspace-control-label">{mobileOpen ? 'Close menu' : 'Menu'}</span>
      </button>
      <button
        type="button"
        className="cs-workspace-collapse-toggle"
        aria-pressed={collapsed}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        onClick={toggleCollapsed}
      >
        {collapsed ? <PanelLeftOpen size={18} aria-hidden="true" /> : <PanelLeftClose size={18} aria-hidden="true" />}
        <span>{collapsed ? 'Expand sidebar' : 'Collapse sidebar'}</span>
      </button>
      <button
        type="button"
        className={'cs-workspace-drawer-backdrop' + (mobileOpen ? ' is-visible' : '')}
        aria-label="Close navigation menu"
        tabIndex={mobileOpen ? 0 : -1}
        onClick={() => { setMobileOpen(false); triggerRef.current?.focus(); }}
      />
    </div>
  );
}
