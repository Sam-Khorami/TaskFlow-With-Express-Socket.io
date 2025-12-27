import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export class Jwt {

    private static instance: Jwt;
    private accessTokenSecretKey: string;
    private refreshTokenSecretKey: string;

    private constructor() {

        this.accessTokenSecretKey = process.env.ACCESS_SECRET_KEY!;
        this.refreshTokenSecretKey = process.env.REFRESH_SECRET_KEY!;

    }

    public static getInstance = () => {

        if (!Jwt.instance) Jwt.instance = new Jwt();
        return Jwt.instance;

    }

    public generateAccessToken = (userId: number, username: string, role: string) => {

        return jwt.sign({userId, username, role}, this.accessTokenSecretKey, {

            expiresIn: "10m"

        });

    }

    public generateRefreshToken = (userId: number, username: string, role: string) => {

        return jwt.sign({userId, username, role}, this.refreshTokenSecretKey, {

            expiresIn: "7d"

        });

    }

    public accessTokenVerification = (token: string) => {

        return jwt.verify(token, this.accessTokenSecretKey);

    }

}