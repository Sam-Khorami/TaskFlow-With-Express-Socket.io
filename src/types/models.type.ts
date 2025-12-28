export const InviteStatusMap = {
    accepted: "accepted",
    rejected: "rejected",
    pending: "pending",
} as const;

export const TaskStatusMap = {
    todo: "todo",
    in_progress: "in_progress",
    done: "done"
};

export const UserRoleMap = {
    user: "user",
    admin: "admin"
};

export const MemberRoleMap = {
    member: "member",
    owner: "owner"
};

export type InviteStatus = (typeof InviteStatusMap) [keyof typeof InviteStatusMap];
export type TaskStatus = "todo" | "in_progress" | "done";
export type UserRole = "user" | "admin";
export type MemberRole = "member" | "owner";


export interface UserModel {
    id?: number,
    username: string,
    password: string,
    role?: UserRole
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
    memberRole?: MemberRole
};

export interface InviteModel {
    id?: number,
    projectId?: number,
    senderId?: number,
    receiverId?: number,
    status?: InviteStatus,
};

export interface TaskModel {

    id?: number,
    name: string,
    ownerId?: number,
    projectId?: number,
    status?: TaskStatus

}