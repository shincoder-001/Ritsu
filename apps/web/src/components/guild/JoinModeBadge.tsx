import type { JoinMode } from "../../types/guild";

interface JoinModeBadgeProps {
    mode: JoinMode;
}

const JOIN_MODE_CONFIG: Record<JoinMode, { label: string; className: string }> = {
    OPEN: {
    label: "Open",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    },
    APPLICATION: {
    label: "Application",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    },
    INVITE_ONLY: {
    label: "Invite Only",
    className: "border-slate-600/50 bg-slate-800/80 text-slate-300",
    },
};

export default function JoinModeBadge({ mode }: JoinModeBadgeProps) {
    const { label, className } = JOIN_MODE_CONFIG[mode];

    return (
    <span
        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap
        ${className}`}
    >
        {label}
    </span>
    );
}

