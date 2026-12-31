import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import GuildCard from "../../components/guild/GuildCard";
import { getGuilds } from "../../services/guild.service";
import type { Guild, JoinMode } from "../../types/guild";

type JoinModeFilter = "ALL" | JoinMode;

const FILTER_OPTIONS: { value: JoinModeFilter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "OPEN", label: "Open" },
  { value: "APPLICATION", label: "Application" },
  { value: "INVITE_ONLY", label: "Invite Only" },
];

function GuildCardSkeleton() {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-lg bg-slate-800" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 rounded bg-slate-800" />
          <div className="h-3 w-12 rounded bg-slate-800" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-slate-800" />
        <div className="h-3 w-4/5 rounded bg-slate-800" />
      </div>
      <div className="mt-6 h-1.5 w-full rounded-full bg-slate-800" />
    </div>
  );
}

export default function GuildExplorerPage() {
  const [guilds, setGuilds] = useState<Guild[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [joinModeFilter, setJoinModeFilter] = useState<JoinModeFilter>("ALL");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function fetchGuilds() {
      try {
        const data = await getGuilds();
        if (!ignore) setGuilds(data);
      } catch {
        if (!ignore) {
          setError("Could not load guilds right now. Please try again.");
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    void fetchGuilds();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const handleRetry = () => {
    setIsLoading(true);
    setError(null);
    setReloadKey((k) => k + 1);
  };

  const filteredGuilds = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return guilds.filter((guild) => {
      const matchesMode =
        joinModeFilter === "ALL" || guild.joinMode === joinModeFilter;
      if (!matchesMode) return false;
      if (!query) return true;

      return (
        guild.name.toLowerCase().includes(query) ||
        guild.tag.toLowerCase().includes(query) ||
        (guild.description ?? "").toLowerCase().includes(query)
      );
    });
  }, [guilds, searchQuery, joinModeFilter]);

  const hasActiveFilters =
    searchQuery.trim() !== "" || joinModeFilter !== "ALL";

  const clearFilters = () => {
    setSearchQuery("");
    setJoinModeFilter("ALL");
  };
  return (
    <section className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Explore Guilds
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Find a coding clan, solve challenges together, and level up as a
            team.
          </p>
        </div>

        <Link
          to="/guilds/new"
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium
              text-white hover:bg-indigo-500 transition-colors"
        >
          + Create Guild
        </Link>
      </div>

      {/* Search + JoinMode Filters */}
      <div
        className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-4 lg:flex-row
          lg:items-center lg:justify-between"
      >
        <div className="w-full lg:max-w-sm">
          <label htmlFor="guild-search" className="sr-only">
            Search guilds
          </label>
          <input
            id="guild-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, tag, or description..."
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-slate-100
                placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter by join mode"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = joinModeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setJoinModeFilter(option.value)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "border-indigo-500 bg-indigo-500/20 text-indigo-200"
                    : "border-slate-700 bg-slate-950 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Async States */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <GuildCardSkeleton />
          <GuildCardSkeleton />
          <GuildCardSkeleton />
        </div>
      ) : error ? (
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
      ) : filteredGuilds.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/30 p-10 text-center">
          <h2 className="text-base font-semibold text-slate-200">
            No guilds match your filters
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Try a different search keyword or clear your active filters.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-lg bg-slate-800 px-4 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-700
                  transition-colors cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <>
          <p className="text-xs text-slate-400">
            Showing{" "}
            <span className="font-medium text-slate-200">
              {filteredGuilds.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-slate-200">{guilds.length}</span>{" "}
            guilds
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGuilds.map((guild) => (
              <GuildCard key={guild.id} guild={guild} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
