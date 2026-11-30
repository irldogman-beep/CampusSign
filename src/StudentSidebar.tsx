import React from 'react';
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  Bell,
  UserRound,
  LogOut,
} from 'lucide-react';
import './StudentSidebar.css';
import type { LucideIcon } from 'lucide-react';

export type StudentSection =
  | 'courses'
  | 'attempts'
  | 'results'
  | 'attendance'
  | 'requests'
  | 'inbox'
  | 'profile';

type StudentSidebarProps = {
  activeSection: StudentSection;
  mobileOpen: boolean;
  onNavigate: (section: StudentSection) => void;
  counts: Partial<Record<StudentSection, number>>;
  institutionName: string;
  studentName: string;
  signingOut: boolean;
  onSignOut: () => void | Promise<void>;
};

type NavigationItem = {
  id: StudentSection;
  label: string;
  icon: LucideIcon;
};

type NavigationGroup = {
  label: string;
  items: NavigationItem[];
};

const navigationGroups: NavigationGroup[] = [
  {
    label: 'Overview',
    items: [{ id: 'courses', label: 'Dashboard', icon: BookOpen }],
  },
  {
    label: 'Academics',
    items: [
      { id: 'attempts', label: 'Course attempts', icon: ClipboardList },
      { id: 'results', label: 'Academic results', icon: GraduationCap },
      { id: 'attendance', label: 'Attendance', icon: CalendarDays },
    ],
  },
  {
    label: 'Student services',
    items: [
      { id: 'requests', label: 'Course requests', icon: ClipboardList },
      { id: 'inbox', label: 'Inbox', icon: Bell },
    ],
  },
  {
    label: 'Account',
    items: [{ id: 'profile', label: 'My profile', icon: UserRound }],
  },
];

export default function StudentSidebar({
  activeSection,
  mobileOpen,
  onNavigate,
  counts,
  institutionName,
  studentName,
  signingOut,
  onSignOut,
}: StudentSidebarProps) {
  return (
    <aside id="student-workspace-navigation" className={`cs-workspace-sidebar cs-student-sidebar${mobileOpen ? " is-open" : ""}`} aria-label="Student portal sidebar">
      <div className="cs-student-sidebar__brand">
        <span className="cs-student-sidebar__mark" aria-hidden="true">
          <GraduationCap size={21} />
        </span>
        <span className="cs-student-sidebar__brand-copy">
          <span className="cs-student-sidebar__eyebrow">Student Portal</span>
          <strong title={institutionName}>{institutionName}</strong>
        </span>
      </div>

      <nav className="cs-student-sidebar__navigation" aria-label="Student dashboard sections">
        {navigationGroups.map((group) => (
          <section className="cs-student-sidebar__group" key={group.label} aria-label={group.label}>
            <h2 className="cs-student-sidebar__group-label">{group.label}</h2>
            <div className="cs-student-sidebar__group-items">
              {group.items.map(({ id, label, icon: Icon }) => {
                const active = activeSection === id;
                const count = counts[id];
                return (
                  <button
                    className={`cs-student-sidebar__item${active ? ' is-active' : ''}`}
                    key={id}
                    type="button"
                    onClick={() => onNavigate(id)}
                    aria-current={active ? 'page' : undefined}
                  >
                    <Icon size={17} aria-hidden />
                    <span className="cs-student-sidebar__item-label">{label}</span>
                    {typeof count === 'number' && (
                      <span className="cs-student-sidebar__count" aria-label={`${count} ${label.toLowerCase()}`}>
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </nav>

      <div className="cs-student-sidebar__footer">
        <div className="cs-student-sidebar__identity">
          <span className="cs-student-sidebar__avatar" aria-hidden="true">
            {studentName.trim().slice(0, 1).toUpperCase() || 'S'}
          </span>
          <span className="cs-student-sidebar__identity-copy">
            <strong title={studentName}>{studentName}</strong>
            <span>Student account</span>
          </span>
        </div>
        <button
          className="cs-student-sidebar__logout"
          type="button"
          onClick={onSignOut}
          disabled={signingOut}
        >
          <LogOut size={17} aria-hidden />
          <span>{signingOut ? 'Signing out…' : 'Log out'}</span>
        </button>
      </div>
    </aside>
  );
}
