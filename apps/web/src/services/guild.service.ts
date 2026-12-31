import { MOCK_GUILDS, MOCK_MEMBERS } from "../data/mockGuilds";
import type { Guild, GuildMember } from "../types/guild";

export async function getGuilds(): Promise<Guild[]> {
    return MOCK_GUILDS;
}

export async function getGuildBySlug(slug: string): Promise<Guild | undefined> {
    return MOCK_GUILDS.find((g) => g.slug === slug);
}

export async function getGuildMembers(guildId: string): Promise<GuildMember[]> {
    return MOCK_MEMBERS.filter((m) => m.guildId === guildId)

}