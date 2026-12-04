import React from 'react';
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  Bell,
  UserRound,
  BarChart3,
  LayoutDashboard,
  Users,
  UserCog,
  ShieldAlert,
  History,
  Layers,
  QrCode,
  FileCheck,
  CheckCircle2,
  BadgeCheck,
  Award,
  Database,
  ShieldCheck,
  ExternalLink,
  Building2,
  Palette,
  Plus,
  Pencil,
  RefreshCw,
  Search,
  Command,
  Home,
  LogOut,
} from 'lucide-react';
import { useIsMobile } from './hooks/useIsMobile';

export type NavigationSection =
  | 'dashboard' | 'attendance' | 'results' | 'attempts' | 'enrolments' | 'inbox' | 'profile'
  | 'overview' | 'monitoring' | 'lecturers' | 'student-accounts' | 'academic' | 'assessments'
  | 'announcements' | 'audit' | 'branding' | 'sessions' | 'calendar' | 'settings';

export type NavigationItem = {
  id: NavigationSection;
  label: string;
  icon: React.ElementType;
  count?: number;
  badge?: string;
  badgeType?: 'default' | 'success' | 'warning' | 'danger';
  shortcut?: number;
  description?: string;
};

export type NavigationGroup = {
  id: string;
  label: string;
  items: NavigationItem[];
  description?: string;
};

export type WorkspaceSidebarProps = {
  activeSection: NavigationSection;
  mobileOpen: boolean;
  onNavigate: (section: NavigationSection) => void;
  groups: NavigationGroup[];
  institutionName: string;
  user?: {
    name: string;
    email?: string;
    role?: string;
    avatar?: string;
  };
  unreadCount?: number;
  showCollapseToggle?: boolean;
  onCollapse?: (collapsed: boolean) => void;
  showBranding?: boolean;
  branding?: {
    brandName?: string;
    logoUrl?: string;
    primaryColor?: string;
    accentColor?: string;
  };
};

const defaultStudentGroups: NavigationGroup[] = [
  {
    id: 'overview',
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: Home, shortcut: 1 },
      { id: 'attendance', label: 'Attendance', icon: CalendarDays, shortcut: 2 },
      { id: 'results', label: 'Results', icon: GraduationCap, shortcut: 3 },
    ],
  },
  {
    id: 'academic',
    label: 'Academic',
    items: [
      { id: 'attempts', label: 'Course attempts', icon: ClipboardList, shortcut: 4 },
      { id: 'enrolments', label: 'Course requests', icon: Users, shortcut: 5 },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    items: [
      { id: 'inbox', label: 'Inbox', icon: Bell, shortcut: 6 },
      { id: 'profile', label: 'Profile', icon: UserRound, shortcut: 7 },
    ],
  },
];

const defaultAdminGroups: NavigationGroup[] = [
  {
    id: 'overview',
    label: 'Dashboard',
    description: 'See key figures for attendance and course management.',
    items: [
      { id: 'overview', label: 'Overview', icon: BarChart3, shortcut: 1 },
      { id: 'monitoring', label: 'Attendance', icon: LayoutDashboard, shortcut: 2 },
      { id: 'sessions', label: 'Sessions', icon: QrCode, shortcut: 3 },
    ],
  },
  {
    id: 'academic',
    label: 'Academic',
    description: 'Manage courses, departments and academic structure.',
    items: [
      { id: 'academic', label: 'Courses', icon: BookOpen, shortcut: 4 },
      { id: 'assessments', label: 'Assessments', icon: Award, shortcut: 5 },
    ],
  },
  {
    id: 'people',
    label: 'People',
    description: 'Manage lecturers and student accounts.',
    items: [
      { id: 'lecturers', label: 'Lecturers', icon: UserCog, shortcut: 6 },
      { id: 'student-accounts', label: 'Students', icon: Users, shortcut: 7 },
    ],
  },
  {
    id: 'system',
    label: 'System',
    description: 'Manage announcements and system settings.',
    items: [
      { id: 'announcements', label: 'Announcements', icon: Bell, shortcut: 8 },
      { id: 'audit', label: 'Audit', icon: History, shortcut: 9 },
      { id: 'branding', label: 'Branding', icon: Palette, shortcut: 0 },
    ],
  },
];

export function getStudentNavigationGroups(): NavigationGroup[] {
  return defaultStudentGroups;
}

export function getAdminNavigationGroups(): NavigationGroup[] {
  return defaultAdminGroups;
}

export default function WorkspaceSidebar({
  activeSection,
  mobileOpen,
  onNavigate,
  groups = defaultStudentGroups,
  institutionName,
  user,
  unreadCount = 0,
  showCollapseToggle = false,
  onCollapse,
  showBranding = true,
  branding,
}: WorkspaceSidebarProps) {
  const isMobile = useIsMobile();
  const canCollapse = showCollapseToggle && onCollapse;

  const getBadgeClass = (type?: string) => {
    switch (type) {
      case 'success': return 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200';
      case 'warning': return 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200';
      case 'danger': return 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-200';
      default: return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
    }
  };

  const isActive = (section: NavigationSection) => activeSection === section;

  const getSectionLabel = (section: NavigationSection) => {
    const labels: Record<NavigationSection, string> = {
      dashboard: 'Dashboard',
      attendance: 'Attendance',
      results: 'Results',
      attempts: 'Course attempts',
      enrolments: 'Enrolments',
      inbox: 'Inbox',
      profile: 'Profile',
      overview: 'Overview',
      monitoring: 'Attendance',
      sessions: 'Sessions',
      lecturers: 'Lecturers',
      'student-accounts': 'Students',
      academic: 'Courses',
      assessments: 'Assessments',
      announcements: 'Announcements',
      audit: 'Audit',
      branding: 'Branding',
      calendar: 'Calendar',
      settings: 'Settings',
    };
    return labels[section] || section;
  };

  return (
    <aside
      className={`cs-workspace-sidebar ${mobileOpen ? 'is-open' : ''} ${canCollapse ? (isMobile ? '' : (onCollapse && (groups.length > 0) ? 'is-collapsed' : '')) : ''}`}
      aria-label="Workspace navigation"
    >
      <div className="cs-workspace-sidebar__brand">
        <span className="cs-workspace-sidebar__mark" aria-hidden="true">
          <GraduationCap size={20} />
        </span>
        {showBranding && (
          <span className="cs-workspace-sidebar__brand-copy">
            <span className="cs-workspace-sidebar__eyebrow">
              {branding?.brandName || institutionName || 'Workspace'}
            </span>
            <strong title={institutionName}>{institutionName}</strong>
          </span>
        )}
      </div>

      <nav className="cs-workspace-sidebar__navigation" aria-label="Workspace sections">
        {groups.map((group) => (
          <section key={group.id} className="cs-workspace-sidebar__group">
            <h2 className="cs-workspace-sidebar__group-label">{group.label}</h2>
            {group.description && (
              <p className="cs-workspace-sidebar__group-description">{group.description}</p>
            )}
            <div className="cs-workspace-sidebar__group-items">
              {group.items.map((item) => {
                const active = isActive(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`cs-workspace-sidebar__item ${active ? 'is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    aria-label={`${item.label}${item.shortcut ? ` (shortcut ${item.shortcut})` : ''}`}
                  >
                    <item.icon size={17} aria-hidden={true} />
                    <span className="cs-workspace-sidebar__item-label">{item.label}</span>
                    {item.count !== undefined && (
                      <span className={`cs-workspace-sidebar__count ${getBadgeClass(item.badgeType)}`}>
                        {item.count > 99 ? '99+' : item.count}
                      </span>
                    )}
                    {item.badge && (
                      <span className={`cs-workspace-sidebar__badge ${getBadgeClass(item.badgeType)}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </nav>

      {user && (
        <div className="cs-workspace-sidebar__footer">
          <div className="cs-workspace-sidebar__identity">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="cs-workspace-sidebar__avatar"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            ) : (
              <span className="cs-workspace-sidebar__avatar" aria-hidden="true">
                {user.name?.[0]?.toUpperCase() || 'U'}
              </span>
            )}
            <span className="cs-workspace-sidebar__identity-copy">
              <strong title={user.name}>{user.name}</strong>
              <span>{user.role || 'User'}</span>
            </span>
          </div>
          {unreadCount > 0 && (
            <div className="cs-workspace-sidebar__notifications">
              <span className="cs-workspace-sidebar__notifications-count">{unreadCount}</span>
              <span className="cs-workspace-sidebar__notifications-label">unread messages</span>
            </div>
          )}
        </div>
      )}

      {canCollapse && (
        <button
          type="button"
          onClick={() => onCollapse(!isMobile && (Boolean(document.body.classList.contains('is-collapsed'))))}
          className="cs-workspace-sidebar__collapse-toggle"
          aria-label={isMobile ? 'No collapse on mobile' : 'Collapse sidebar'}
        >
          <span>{isMobile ? 'Menu' : isMobile ? 'Expand' : 'Collapse'}</span>
        </button>
      )}
    </aside>
  );
}