export type JoinMode = "OPEN" | "APPLICATION" | "INVITE_ONLY";

export type GuildRole = "MASTER" | "MANAGER" | "MEMBER" | "RECRUIT";

export interface PublicUser {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string | null;
}

export interface Guild {
    id: string;
    name: string;
    slug: string;
    tag: string;
    description: string | null;
    joinMode: JoinMode;
    inviteCode: string;
    maxMembers: number;
    ownerId: string;
    createdAt: string;
    updatedAt: string;
    // Optional summary returned by backend later
    memberCount?: number;
}

export interface GuildMember {
    id: string;
    guildId: string;
    userId: string;
    role: GuildRole;
    joinedAt: string;
    user: PublicUser;
}

export interface CreateGuildInput {
    name: string;
    tag: string;
    description: string | null;
    joinMode: JoinMode;
    maxMembers: number;
}