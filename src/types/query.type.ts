export interface createUserByDefaultQuery {
    username: string,
    password: string
};

export interface createUserQuery {
    username: string,
    password: string,
    role: "user" | "admin",
    memberShip: "owner" | "member" | "none"
};

export interface createAccessToken {
    token: string,
    userId: number,
    expiresAt: Date
};

export interface createRefreshToken {
    token: string,
    userId: number,
    expiresAt: Date
};

export interface deleteTokens {
    accessToken: string,
    refreshToken: string
};

export interface createProject {
    name: string,
    ownerId: number,
    description: string
};

export interface createMembership {
    projectId: number,
    projectName: string,
    ownerId?: number,
    ownerName: string,
    memberId?: number,
    memberName: string,
    memberRole: "owner" | "member"
};

export interface createInvite {
    projectId: number,
    senderId: number,
    receiverId: number
};