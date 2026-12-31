import { MOCK_GUILDS, MOCK_MEMBERS } from "../data/mockGuilds";
import type { CreateGuildInput, Guild, GuildMember } from "../types/guild";


function toSlug(name: string): string {
    return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
export async function getGuilds(): Promise<Guild[]> {
    return [...MOCK_GUILDS];
}

export async function getGuildBySlug(slug: string): Promise<Guild | undefined> {
    return MOCK_GUILDS.find((g) => g.slug === slug);
}

export async function getGuildMembers(guildId: string): Promise<GuildMember[]> {
    return MOCK_MEMBERS.filter((m) => m.guildId === guildId);
}

export async function createGuild(input: CreateGuildInput): Promise<Guild> {
    const slug = toSlug(input.name);
    const tag = input.tag.trim().toUpperCase();

    const duplicate = MOCK_GUILDS.find(
    (g) =>
        g.name.toLowerCase() === input.name.trim().toLowerCase() ||
        g.tag.toUpperCase() === tag ||
        g.slug === slug
    );
    if (duplicate) {
    throw new Error("A guild with that name or tag already exists.");
    }

    const now = new Date().toISOString();
    const newGuild: Guild = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    slug,
    tag,
    description: input.description?.trim() || null,
    joinMode: input.joinMode,
    inviteCode: `${tag}${Math.floor(100 + Math.random() * 900)}`,
    maxMembers: input.maxMembers,
    ownerId: "u1111111-1111-4111-8111-111111111111", // mock current user
    createdAt: now,
    updatedAt: now,
    memberCount: 1,
    };

    MOCK_GUILDS.unshift(newGuild);
    return newGuild;
}