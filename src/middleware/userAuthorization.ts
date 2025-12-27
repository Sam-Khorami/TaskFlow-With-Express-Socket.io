import jwt from 'jsonwebtoken';
import { Jwt } from '../utils/index';
import { Request, Response, NextFunction } from 'express';
import { TokenQuery } from '../dal/index.query';

export class UserAuthorization {

    private jwt: Jwt
    private tokenQuery: TokenQuery;

    constructor () {

        this.jwt = Jwt.getInstance();
        this.tokenQuery = TokenQuery.getInstance();

    }

    public authorization = async (request: Request, response: Response, next: NextFunction) => {

        try {

            const authHeader = request.headers.authorization;
            const token = authHeader?.split(" ")[1];

            if (!token) return response.status(404).json({ success: false, message: "The token not found!" });
            
            const checkDB = await this.tokenQuery.findAccessTokenByToken(token);
            const expiration = checkDB?.getDataValue("expiresAt");
            
            if (!checkDB || expiration! < new Date(Date.now())) return response.status(400).json({ success: false, message: "The token expiraed or it's invalid" });

            const decoded = this.jwt.accessTokenVerification(token);

            (request as any).user = decoded;
            next();

        }

        catch(error: any) {

            if (error instanceof jwt.TokenExpiredError) return response.status(401).json({ success: false, message: "Token expired!" }).end();
            if (error instanceof jwt.JsonWebTokenError) return response.status(401).json({ success: false, message: "The token is invalid" }).end();

            console.log(error);
            return response.status(500).json({ success: false, message: "Internal Server Error" }).end();

        }

    }

}