import { Link } from "react-router-dom";
import type { Guild } from "../../types/guild";
import JoinModeBadge from "./JoinModeBadge";

interface GuildCardProps {
    guild: Guild;
}

export default function GuildCard({ guild }: GuildCardProps) {
    const memberCount = guild.memberCount ?? 0;
    const fillPercent =
    guild.maxMembers > 0
        ? Math.min(100, Math.round((memberCount / guild.maxMembers) * 100))
        : 0;
    const isFull = memberCount >= guild.maxMembers;

    return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-5
    transition-all hover:border-indigo-500/60 hover:bg-slate-900">
        <div>
        {/* Top Row: Tag Emblem + Name + JoinMode Badge */}
        <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
            <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-indigo-500/30
                bg-indigo-500/10 font-mono text-sm font-bold tracking-wide text-indigo-300"
                aria-hidden="true"
            >
                {guild.tag}
            </div>

            <div className="min-w-0">
                <h2 className="truncate text-base font-semibold text-white group-hover:text-indigo-300 transition-colors">
                {guild.name}
                </h2>
                <p className="text-xs font-mono text-slate-400">[{guild.tag}]</p>
            </div>
            </div>

            <JoinModeBadge mode={guild.joinMode} />
        </div>

        {/* Description (fixed 2-line clamp keeps grid cards even) */}
        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-slate-400">
            {guild.description ?? "No description provided yet."}
        </p>
        </div>

        {/* Footer: Member capacity bar + View link */}
        <div className="mt-5 pt-4 border-t border-slate-800/80">
        <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">
            Members{" "}
            <span className={isFull ? "font-medium text-rose-400" : "font-medium text-slate-200"}>
                {memberCount} / {guild.maxMembers}
            </span>
            </span>

            <Link
            to={`/guilds/${guild.slug}`}
            className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors focus:outline-none
            focus:underline"
            >
            View Guild →
            </Link>
        </div>

        <div
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800"
            role="progressbar"
            aria-valuenow={memberCount}
            aria-valuemin={0}
            aria-valuemax={guild.maxMembers}
            aria-label={`${guild.name} member capacity`}
        >
            <div
            className={`h-full rounded-full transition-all ${
                isFull ? "bg-rose-500" : "bg-indigo-500"
            }`}
            style={{ width: `${fillPercent}%` }}
            />
        </div>
        </div>
    </article>
    );
}
