export interface UserModel {
    id?: number,
    username: string,
    password: string,
    role?: "user" | "admin"
};

export interface AccessTokenModel {
    id?: number,
    token: string,
    userId?: number,
    expiresAt: Date,
    isRevoked: boolean
};

export interface RefreshTokenModel {
    id?: number,
    token: string,
    userId?: number,
    expiresAt: Date,
    isRevoked: boolean
};

export interface ProjectModel {
    id?: number,
    ownerId: number,
    name: string,
    description: string
};

export interface MemberShipModel {
    id?: number,
    projectId?: number,
    projectName: string,
    ownerId?: number,
    ownerName: string,
    memberId?: number,
    memberName: string,
    memberRole?: "owner" | "member"
};

export const InviteStatusMap = {
    accepted: "accepted",
    rejected: "rejected",
    pending: "pending",
} as const;

export type InviteStatus = (typeof InviteStatusMap) [keyof typeof InviteStatusMap];

export interface InviteModel {
    id?: number,
    projectId?: number,
    senderId?: number,
    receiverId?: number,
    status?: InviteStatus,
};