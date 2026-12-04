import React from 'react';
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  Bell,
  UserRound,
  Home,
  Menu,
  X,
} from 'lucide-react';
import { useIsMobile } from './hooks/useIsMobile';

export type StudentSection =
  | 'dashboard'
  | 'attendance'
  | 'results'
  | 'attempts'
  | 'enrolments'
  | 'inbox'
  | 'profile';

type StudentSidebarProps = {
  activeSection: StudentSection;
  mobileOpen: boolean;
  onNavigate: (section: StudentSection) => void;
  counts?: Partial<Record<StudentSection, number>>;
  institutionName: string;
  studentName: string;
  unreadCount?: number;
  showCollapseToggle?: boolean;
  onCollapse?: (collapsed: boolean) => void;
  mobileToggle?: (open: boolean) => void;
};

type NavigationItem = {
  id: StudentSection;
  label: string;
  icon: React.ElementType;
  shortcut?: number;
  count?: number;
};

const navigationGroups: { label: string; items: NavigationItem[] }[] = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: Home, shortcut: 1 },
      { id: 'attendance', label: 'Attendance', icon: CalendarDays, shortcut: 2 },
      { id: 'results', label: 'Results', icon: GraduationCap, shortcut: 3 },
    ],
  },
  {
    label: 'Academic',
    items: [
      { id: 'attempts', label: 'Course attempts', icon: ClipboardList, shortcut: 4 },
      { id: 'enrolments', label: 'Course requests', icon: BookOpen, shortcut: 5 },
    ],
  },
  {
    label: 'Services',
    items: [
      { id: 'inbox', label: 'Inbox', icon: Bell, shortcut: 6 },
      { id: 'profile', label: 'Profile', icon: UserRound, shortcut: 7 },
    ],
  },
];

export default function StudentSidebar({
  activeSection,
  mobileOpen,
  onNavigate,
  counts,
  institutionName,
  studentName,
  unreadCount,
  showCollapseToggle = false,
  onCollapse,
}: StudentSidebarProps) {
  const isMobile = useIsMobile();
  const canCollapse = showCollapseToggle && onCollapse && !isMobile;

  const getSectionLabel = (section: StudentSection): string => {
    const labels: Record<StudentSection, string> = {
      dashboard: 'Dashboard',
      attendance: 'Attendance',
      results: 'Results',
      attempts: 'Course attempts',
      enrolments: 'Course requests',
      inbox: 'Inbox',
      profile: 'Profile',
    };
    return labels[section] || section;
  };

  const isActive = (section: StudentSection): boolean => activeSection === section;

  const handleNavigate = (section: StudentSection) => {
    onNavigate(section);
    if (mobileOpen) {
      const toggleEvent = new CustomEvent('sidebar-navigate');
      window.dispatchEvent(toggleEvent);
    }
  };

  const sidebarClasses = `cs-student-sidebar portal-nav-rail ${mobileOpen ? 'is-open' : ''} ${canCollapse ? 'portal-nav-rail--compact' : ''}`;

  return (
    <aside
      className={sidebarClasses}
      aria-label="Student workspace navigation"
    >
      <div className="portal-nav-brand">
        <span className="portal-nav-mark" aria-hidden="true">
          <GraduationCap size={20} />
        </span>
        <span className="portal-nav-brand-copy">
          <span className="portal-nav-eyebrow">Student Portal</span>
          <strong title={institutionName}>{institutionName}</strong>
        </span>
      </div>

      <nav className="portal-nav-navigation" aria-label="Student dashboard sections">
        {navigationGroups.map((group) => (
          <section key={group.label} className="portal-nav-group">
            <h2 className="portal-nav-group-title">{group.label}</h2>
            <div className="portal-nav-items">
              {group.items.map(({ id, label, icon: Icon, shortcut, count }) => {
                const active = isActive(id);
                const itemCount = counts?.[id] ?? count;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleNavigate(id)}
                    className={`portal-nav-item ${active ? 'is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    aria-label={`${label}${shortcut ? ` (shortcut ${shortcut})` : ''}`}
                  >
                    <Icon className="portal-nav-icon" aria-hidden="true" />
                    <span className="portal-nav-label">{label}</span>
                    {typeof itemCount === 'number' && itemCount > 0 && (
                      <span className={`portal-nav-count ${itemCount > 0 ? 'portal-nav-count--success' : ''}`}>
                        {itemCount > 99 ? '99+' : itemCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </nav>

      <div className="portal-nav-footer">
        <div className="portal-nav-identity">
          <span className="portal-nav-avatar" aria-hidden="true">
            {studentName?.trim().slice(0, 1)?.toUpperCase() || 'S'}
          </span>
          <span className="portal-nav-identity-copy">
            <strong title={studentName}>{studentName}</strong>
            <span>Student account</span>
          </span>
        </div>
        {typeof unreadCount === 'number' && unreadCount > 0 && (
          <div className="portal-nav-notifications">
            <span className="portal-nav-notifications-count">{unreadCount}</span>
            <span className="portal-nav-notifications-label">unread messages</span>
          </div>
        )}
      </div>

      {canCollapse && (
        <button
          type="button"
          onClick={() => onCollapse(!mobileOpen && !!(document.body.classList.contains('portal-nav-collapsed')))}
          className="portal-nav-collapse-toggle"
          aria-label={isMobile ? 'No collapse on mobile' : 'Collapse sidebar'}
        >
          <span>{isMobile ? 'Menu' : 'Collapse'}</span>
        </button>
      )}
    </aside>
  );
}