import jwt from 'jsonwebtoken';
import { Socket } from 'socket.io';
import { Jwt } from '../utils/index';
import { TokenQuery } from '../dal/index.query';


export class SocketAuthorization {

    private jwt: Jwt;
    private tokenQuery: TokenQuery;

    constructor() {

        this.jwt = Jwt.getInstance();
        this.tokenQuery = TokenQuery.getInstance(); 

    }


    public socketAuthorization = async (socket: Socket, next: Function) => {

        try {
            
            const authHeader = socket.handshake.headers.authorization;
            const token = authHeader?.split(" ")[1];

            if (!token) return next(Error("Token not provided!"));

            const checkDB = await this.tokenQuery.findAccessTokenByToken(token);
            const expiration = checkDB?.getDataValue("expiresAt");

            if (!checkDB || expiration! < new Date()) return next(new Error("Token expired or invalid431"));
            
            const decoded = this.jwt.accessTokenVerification(token);
            socket.data.user = decoded;

            next();

        }

        catch(error) {

            if (error instanceof jwt.TokenExpiredError) return next(new Error("Token expired"));
            if (error instanceof jwt.JsonWebTokenError)return next(new Error("Invalid token"));

            console.log(error);
            return next(new Error("Internal socket authorization error"));
                
        }

    }

}