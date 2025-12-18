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