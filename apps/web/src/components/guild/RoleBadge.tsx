import type { GuildRole } from "../../types/guild";

interface RoleBadgeProps {
  role: GuildRole;
}

const ROLE_CONFIG: Record<GuildRole, { label: string; className: string }> = {
  MASTER: {
    label: "Master",
    className: "border-amber-500/40 bg-amber-500/15 text-amber-300",
  },
  MANAGER: {
    label: "Manager",
    className: "border-indigo-500/40 bg-indigo-500/15 text-indigo-300",
  },
  MEMBER: {
    label: "Member",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
  RECRUIT: {
    label: "Recruit",
    className: "border-slate-600/50 bg-slate-800/80 text-slate-300",
  },
};

export default function RoleBadge({ role }: RoleBadgeProps) {
  const { label, className } = ROLE_CONFIG[role];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap
          ${className}`}
    >
      {label}
    </span>
  );
}