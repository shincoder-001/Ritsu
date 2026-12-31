import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import GuildCard from "../../components/guild/GuildCard";
import { createGuild } from "../../services/guild.service";
import type { Guild, JoinMode } from "../../types/guild";

interface FormErrors {
  name?: string;
  tag?: string;
  description?: string;
  maxMembers?: string;
}

const JOIN_MODE_OPTIONS: { value: JoinMode; label: string; hint: string }[] = [
  { value: "OPEN", label: "Open", hint: "Anyone can join instantly." },
  {
    value: "APPLICATION",
    label: "Application",
    hint: "Officers review join requests.",
  },
  {
    value: "INVITE_ONLY",
    label: "Invite Only",
    hint: "Members join via invite code.",
  },
];

function validate(fields: {
  name: string;
  tag: string;
  description: string;
  maxMembers: number;
}): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = fields.name.trim();
  const trimmedTag = fields.tag.trim();

  if (trimmedName.length < 3 || trimmedName.length > 40) {
    errors.name = "Guild name must be between 3 and 40 characters.";
  }

  if (!/^[A-Za-z0-9]{2,5}$/.test(trimmedTag)) {
    errors.tag = "Tag must be 2–5 letters or numbers (no spaces).";
  }

  if (fields.description.length > 240) {
    errors.description = "Description cannot exceed 240 characters.";
  }

  if (
    !Number.isInteger(fields.maxMembers) ||
    fields.maxMembers < 5 ||
    fields.maxMembers > 50
  ) {
    errors.maxMembers = "Max members must be a whole number between 5 and 50.";
  }

  return errors;
}

export default function CreateGuildPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [tag, setTag] = useState("");
  const [description, setDescription] = useState("");
  const [joinMode, setJoinMode] = useState<JoinMode>("OPEN");
  const [maxMembers, setMaxMembers] = useState(15);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const previewGuild: Guild = {
    id: "preview",
    name: name.trim() || "Your Guild Name",
    slug: "preview",
    tag: tag.trim().toUpperCase() || "TAG",
    description:
      description.trim() ||
      "Write a short mission statement so developers know what your guild builds.",
    joinMode,
    inviteCode: "XXXXXX",
    maxMembers: maxMembers >= 5 ? maxMembers : 15,
    ownerId: "preview-owner",
    createdAt: "",
    updatedAt: "",
    memberCount: 1,
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate({ name, tag, description, maxMembers });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await createGuild({
        name,
        tag,
        description: description.trim() || null,
        joinMode,
        maxMembers,
      });
      navigate("/guilds");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Failed to create guild. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2">
        <Link
          to="/guilds"
          className="w-fit text-sm text-slate-400 hover:text-indigo-300 transition-colors"
        >
          ← Back to Explore Guilds
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Create a Guild
        </h1>
        <p className="text-sm text-slate-400">
          Start your own coding clan. Invite developers and tackle challenges
          together.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Form */}
        <form
          onSubmit={(e) => void handleSubmit(e)}
          noValidate
          className="space-y-5 rounded-xl border border-slate-800 bg-slate-900/60 p-6 lg:col-span-2"
        >
          {submitError && (
            <div
              role="alert"
              className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
            >
              {submitError}
            </div>
          )}

          {/* Name + Tag */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="guild-name"
                className="block text-sm font-medium text-slate-200"
              >
                Guild Name
              </label>
              <input
                id="guild-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Stack Overflowed"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "guild-name-error" : undefined}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-slate-100
                    placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              {errors.name && (
                <p id="guild-name-error" className="mt-1 text-xs text-rose-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="guild-tag"
                className="block text-sm font-medium text-slate-200"
              >
                Tag
              </label>
              <input
                id="guild-tag"
                type="text"
                maxLength={5}
                value={tag}
                onChange={(e) => setTag(e.target.value.toUpperCase())}
                placeholder="e.g. SOF"
                aria-invalid={Boolean(errors.tag)}
                aria-describedby={errors.tag ? "guild-tag-error" : undefined}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 font-mono text-sm
                    uppercase text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1
                    focus:ring-indigo-500"
              />
              {errors.tag && (
                <p id="guild-tag-error" className="mt-1 text-xs text-rose-400">
                  {errors.tag}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="guild-desc"
                className="block text-sm font-medium text-slate-200"
              >
                Description{" "}
                <span className="text-slate-500 font-normal">(optional)</span>
              </label>
              <span className="text-xs text-slate-500">
                {description.length}/240
              </span>
            </div>
            <textarea
              id="guild-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What does your guild focus on? CP, backend systems, open source..."
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? "guild-desc-error" : undefined
              }
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-slate-100
                  placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            {errors.description && (
              <p id="guild-desc-error" className="mt-1 text-xs text-rose-400">
                {errors.description}
              </p>
            )}
          </div>

          {/* Join Mode */}
          <fieldset>
            <legend className="text-sm font-medium text-slate-200">
              Join Mode
            </legend>
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {JOIN_MODE_OPTIONS.map((option) => {
                const selected = joinMode === option.value;
                return (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-lg border p-3 transition-colors ${
                      selected
                        ? "border-indigo-500 bg-indigo-500/10"
                        : "border-slate-700 bg-slate-950 hover:border-slate-600"
                    }`}
                  >
                    <input
                      type="radio"
                      name="joinMode"
                      value={option.value}
                      checked={selected}
                      onChange={() => setJoinMode(option.value)}
                      className="sr-only"
                    />
                    <span className="block text-sm font-medium text-slate-100">
                      {option.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-400">
                      {option.hint}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Max Members */}
          <div className="max-w-xs">
            <label
              htmlFor="guild-max"
              className="block text-sm font-medium text-slate-200"
            >
              Maximum Members
            </label>
            <input
              id="guild-max"
              type="number"
              min={5}
              max={50}
              value={maxMembers}
              onChange={(e) => setMaxMembers(Number(e.target.value))}
              aria-invalid={Boolean(errors.maxMembers)}
              aria-describedby={
                errors.maxMembers ? "guild-max-error" : undefined
              }
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-slate-100
                  focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            {errors.maxMembers && (
              <p id="guild-max-error" className="mt-1 text-xs text-rose-400">
                {errors.maxMembers}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
            <Link
              to="/guilds"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800
                  transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-500
                  disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {isSubmitting ? "Creating..." : "Create Guild"}
            </button>
          </div>
        </form>

        {/* Live Card Preview */}
        <aside className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Live Preview
          </h2>
          <div className="pointer-events-none">
            <GuildCard guild={previewGuild} />
          </div>
          <p className="text-xs text-slate-500">
            This is how your guild will appear in Explore Guilds.
          </p>
        </aside>
      </div>
    </section>
  );
}
