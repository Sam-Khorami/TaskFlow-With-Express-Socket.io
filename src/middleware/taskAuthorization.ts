import jwt from 'jsonwebtoken';
import { Jwt } from '../utils/index';
import { UserQuery, MemberShipQuery, TaskQuery } from '../dal/index.query';
import { Request, Response, NextFunction } from 'express';

export class TaskAuthorization {

    private jwt: Jwt;
    private userQuery: UserQuery;
    private taskQuery: TaskQuery;
    private memberShipQuery: MemberShipQuery;

    constructor () {

        this.jwt = Jwt.getInstance();
        this.userQuery = UserQuery.getInstance();
        this.taskQuery = TaskQuery.getInstance();
        this.memberShipQuery = MemberShipQuery.getInstance();

    }

    public authorization = async (request: Request, response: Response, next: NextFunction) => {

        try {

            const authHeader = request.headers.authorization;
            const token = authHeader?.split(" ")[1];

            if (!token) return response.status(404).json({ success: false, message: "Token Not Found" }).end();

            const decoded = this.jwt.accessTokenVerification(token);
            (request as any).user = decoded;

            const userId = (request as any).user.userId;
            const checkDB = await this.userQuery.findUserById(userId);
            if (!checkDB) return response.status(404).json({ success: false, message: "User Not Found!" }).end();

            const checkMemberShip = await this.memberShipQuery.findMemberShipByUserId(userId);
            if (!checkMemberShip) return response.status(401).json({ success: false, message: "You Do Not Have Access!" }).end();
            
            const projectId = checkMemberShip.getDataValue("projectId");

            (request as any).project = projectId;
            next();

        }

        catch(error) {

            if (error instanceof jwt.TokenExpiredError) return response.status(410).json({ success: false, message: "Token expired!" }).end();
            if (error instanceof jwt.JsonWebTokenError) return response.status(401).json({ success: false, message: "Token Invalid!" }).end();

            console.log(error);
            return response.status(500).json({ success: false, message: "Internal Server Error" }).end();

        }

    }


    public taskStatusAuthorization = async (request: Request, response: Response, next: NextFunction) => {

        try {

            const authHeader = request.headers.authorization;
            const token = authHeader?.split(" ")[1];

            if (!token) return response.status(404).json({ success: false, message: "Token Not Found!" }).end();

            const decoded = this.jwt.accessTokenVerification(token);
            (request as any).user = decoded;

            const userId = (request as any).user.userId;

            const checkDB = await this.userQuery.findUserById(userId);
            if (!checkDB) return response.status(404).json({ success: false, message: "User not found!" }).end();

            const checkOwnerShip = await this.taskQuery.findTaskByOwnerId(userId);
            if (!checkOwnerShip) return response.status(401).json({ success: false, message: "You Do Not Have Access!" }).end();

            next();

        }

        catch(error) {

            if (error instanceof jwt.TokenExpiredError) return response.status(410).json({ success: false, message: "Token expired!" }).end();
            if (error instanceof jwt.JsonWebTokenError) return response.status(401).json({ success: false, message: "Token Invalid!" }).end();

            console.log(error);
            return response.status(500).json({ success: false, message: "Internal Server Error" }).end();

        }

    }

}