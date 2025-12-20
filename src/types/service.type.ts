import { Request } from 'express';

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