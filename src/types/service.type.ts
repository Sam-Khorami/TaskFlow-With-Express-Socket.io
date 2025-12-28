import { Request } from 'express';
import { TaskStatus } from './models.type'

export interface SignUpService {
    username: string,
    password: string
};

export interface LoginService {
    username: string,
    password: string
};

export interface UpdateProfileUsernameService {
    previousUsername: string,
    password: string,
    newUsername: string
};

export interface UpdateProfilePasswordService {
    username: string,
    previousPassword: string,
    newPassword: string
};

export interface DeleteUserService {
    username: string,
    password: string
};

export interface CreateProjectService {
    name: string,
    description: string,
    request: Request
};

export interface SendInviteService {
    projectId: number,
    receiverUsername: string,
    request: Request
};

export interface AcceptInviteService {
    inviteId: number,
    request: Request
};

export interface RejectInviteService {
    inviteId: number,
    request: Request
};

export interface CreateTaskService {
    name: string,
    request: Request
};

export interface UpdateTaskService {
    previousName: string,
    newName: string
};

export interface ChangeStatusService {
    taskName: string,
    status: TaskStatus
};