export interface UserModel {
    id?: number,
    username: string,
    password: string,
    role?: "user" | "admin",
    memberShip?: "owner" | "member" | "none"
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