import jwt from 'jsonwebtoken';
import { Jwt } from '../utils/index';
import { Request, Response, NextFunction } from 'express';
import { TokenQuery, ProjectQuery } from '../dal/index.query';


export class OwnerAuthorization {

    private jwt: Jwt;
    private tokenQuery: TokenQuery;
    private projectQuery: ProjectQuery;

    constructor () {

        this.jwt = Jwt.getInstance();
        this.tokenQuery = TokenQuery.getInstance();
        this.projectQuery = ProjectQuery.getInstance();

    }

    public authorization = async (request: Request, response: Response, next: NextFunction) => {

        try {

            const { projectId } = request.body;
            const id = parseInt(projectId!);

            const authHeader = request.headers.authorization;
            const token = authHeader?.split(" ")[1];

            if (!token) return response.status(401).json({ success: false, message: "Invalid Token" }).end();

            const checkAccessToken = await this.tokenQuery.findAccessTokenByToken(token);
            const expiration = checkAccessToken?.getDataValue("expiresAt");

            if (!checkAccessToken || expiration! < new Date(Date.now())) return response.status(401).json({ success: false, message: "The token does not exists!" }).end();

            const userId = checkAccessToken.getDataValue("userId");
            const checkProject = await this.projectQuery.findProjectByUserIdAndProjectId(userId!, id);
            if (!checkProject) return response.status(400).json({ success: false, message: "You are not owner!" }).end();

            const decoded = this.jwt.accessTokenVerification(token);
            (request as any).user = decoded;

            next();

        }

        catch(error: any) {

            if (error instanceof jwt.TokenExpiredError) return response.status(410).json({ success: false, message: "The token expired!" }).end();
            if (error instanceof jwt.JsonWebTokenError) return response.status(401).json({ success: false, message: "Invalid Token!" });

            console.log(error);
            return response.status(500).json({ success: false, message: "Internal Server Error!" }).end();

        }

    }

}