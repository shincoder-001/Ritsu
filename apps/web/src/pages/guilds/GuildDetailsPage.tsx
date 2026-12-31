import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import JoinModeBadge from "../../components/guild/JoinModeBadge";
import RoleBadge from "../../components/guild/RoleBadge";
import { getGuildBySlug, getGuildMembers } from "../../services/guild.service";
import type { Guild, GuildMember, JoinMode } from "../../types/guild";

const ACTION_LABEL: Record<JoinMode, string> = {
  OPEN: "Join Guild",
  APPLICATION: "Request to Join",
  INVITE_ONLY: "Invite Required",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function GuildDetailsPage() {
  const { slug = "" } = useParams<{ slug: string }>();

  const [guild, setGuild] = useState<Guild | null>(null);
  const [members, setMembers] = useState<GuildMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function fetchDetails() {
      try {
        const foundGuild = await getGuildBySlug(slug);
        if (ignore) return;

        if (!foundGuild) {
          setGuild(null);
          setMembers([]);
          return;
        }

        const memberList = await getGuildMembers(foundGuild.id);
        if (ignore) return;

        setGuild(foundGuild);
        setMembers(memberList);
      } catch {
        if (!ignore) {
          setError("Could not load guild details. Please try again.");
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    void fetchDetails();
    return () => {
      ignore = true;
    };
  }, [slug, reloadKey]);

  const handleRetry = () => {
    setIsLoading(true);
    setError(null);
    setReloadKey((k) => k + 1);
  };

  const handleCopyInvite = async () => {
    if (!guild) return;
    try {
      await navigator.clipboard.writeText(guild.inviteCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setActionNotice(`Invite code: ${guild.inviteCode}`);
    }
  };

  const handleJoinAction = () => {
    if (!guild) return;
    // Placeholder until backend POST /api/guilds/:id/join contract is confirmed
    setActionNotice(
      guild.joinMode === "INVITE_ONLY"
        ? "Invite-only guild — ask a Master or Manager for an invitation."
        : "Membership actions will connect once the backend join API is ready.",
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-4 w-32 rounded bg-slate-800" />
        <div className="h-44 rounded-xl border border-slate-800 bg-slate-900/50" />
        <div className="h-56 rounded-xl border border-slate-800 bg-slate-900/50" />
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-center"
      >
        <p className="text-sm text-rose-200">{error}</p>
        <button
          type="button"
          onClick={handleRetry}
          className="mt-4 rounded-lg border border-rose-400/40 px-4 py-1.5 text-sm font-medium text-rose-200
              hover:bg-rose-500/20 transition-colors cursor-pointer"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!guild) {
    return (
      <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/30 p-10 text-center">
        <h1 className="text-xl font-bold text-white">Guild not found</h1>
        <p className="mt-2 text-sm text-slate-400">
          The guild you are looking for does not exist or may have been removed.
        </p>
        <Link
          to="/guilds"
          className="mt-5 inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500
              transition-colors"
        >
          Back to Explore Guilds
        </Link>
      </div>
    );
  }

  const displayedCount = guild.memberCount ?? members.length;
  const isFull = displayedCount >= guild.maxMembers;

  return (
    <section className="space-y-6">
      <Link
        to="/guilds"
        className="inline-block text-sm text-slate-400 hover:text-indigo-300 transition-colors"
      >
        ← Back to Explore Guilds
      </Link>

      {/* Hero Banner */}
      <div
        className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40
          p-6 sm:p-8"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4 min-w-0">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-indigo-500/40
                bg-indigo-500/15 font-mono text-lg font-bold tracking-wider text-indigo-300"
            >
              {guild.tag}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {guild.name}
                </h1>
                <JoinModeBadge mode={guild.joinMode} />
              </div>
              <p className="mt-1 font-mono text-xs text-slate-400">
                [{guild.tag}] · /{guild.slug}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                {guild.description ?? "No description provided yet."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopyInvite()}
              className="rounded-lg border border-slate-700 bg-slate-950/80 px-3.5 py-2 font-mono text-xs text-slate-300
                  hover:border-indigo-500/60 hover:text-white transition-colors cursor-pointer"
            >
              {copied ? "Copied!" : `Code: ${guild.inviteCode}`}
            </button>

            <button
              type="button"
              disabled={isFull || guild.joinMode === "INVITE_ONLY"}
              onClick={handleJoinAction}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500
                  disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {isFull ? "Guild Full" : ACTION_LABEL[guild.joinMode]}
            </button>
          </div>
        </div>

        {actionNotice && (
          <p
            role="status"
            className="mt-4 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2 text-xs text-indigo-200"
          >
            {actionNotice}
          </p>
        )}

        {/* Quick Stats */}
        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-5 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-slate-400">Members</dt>
            <dd className="mt-1 text-lg font-semibold text-white">
              {displayedCount}{" "}
              <span className="text-sm font-normal text-slate-500">
                / {guild.maxMembers}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Join Mode</dt>
            <dd className="mt-1 text-sm font-medium text-slate-200">
              {guild.joinMode.replace("_", " ")}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Founded</dt>
            <dd className="mt-1 text-sm font-medium text-slate-200">
              {formatDate(guild.createdAt)}
            </dd>
          </div>
        </dl>
      </div>

      {/* Members Roster */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60">
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <h2 className="text-base font-semibold text-white">Members</h2>
          <span className="text-xs text-slate-400">
            {members.length} listed
          </span>
        </div>

        {members.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-400">
            No member records loaded for this guild yet.
          </div>
        ) : (
          <ul className="divide-y divide-slate-800/80">
            {members.map((member) => (
              <li
                key={member.id}
                className="flex items-center justify-between gap-4 px-6 py-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs
                        font-semibold text-indigo-300"
                    aria-hidden="true"
                  >
                    {getInitials(member.user.displayName)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-100">
                      {member.user.displayName}
                    </p>
                    <p className="truncate text-xs text-slate-400">
                      @{member.user.username}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <RoleBadge role={member.role} />
                  <span className="hidden text-xs text-slate-500 sm:inline">
                    Joined {formatDate(member.joinedAt)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
