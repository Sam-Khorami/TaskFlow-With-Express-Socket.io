import bcrypt from 'bcrypt';
import { Transaction } from 'sequelize';
import { Database } from '../config/database';
import { Jwt, Validation } from '../utils/index';
import { LoginService, SignUpService } from '../types/index.type';
import { UserQuery, TokenQuery } from '../dal/index.query';


export class Services {

    private jwt: Jwt;
    private userQuery: UserQuery;
    private tokenQuery: TokenQuery;
    private database: Database;
    private accessTokenExpiration: Date;
    private refreshTokenExpiration: Date;

    constructor () {

        this.jwt = Jwt.getInstance();
        this.userQuery = UserQuery.getInstance();
        this.tokenQuery = TokenQuery.getInstance();
        this.database = Database.getInstance();
        this.accessTokenExpiration = new Date(Date.now() + 10 * 60 * 1000);
        this.refreshTokenExpiration = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    }

    public signUpService = async (params: SignUpService) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            const { username, password } = params;
            if (!username || !password) throw { status: 400, message: "The fields are requiered!" };

            const user = await this.userQuery.findUserByUsername(username);
            if (user) throw { status: 409, message: "The user already exists!" };

            const validator = new Validation(username, password);
            const isValid = validator.validation();
            if (!isValid) throw { status: 400, message: "The fields are not valid" };

            const hashedPassword = await bcrypt.hash(password, 12);
            const newUser = await this.userQuery.createUserByDefault({ username, password: hashedPassword }, t);
            const userId = newUser.getDataValue("id");
            const role = newUser.getDataValue("role");

            const accessToken = this.jwt.generateAccessToken(userId!, username, role!);
            const refreshToken = this.jwt.generateRefreshToken(userId!, username, role!);

            await this.tokenQuery.createAccessToken({ token: accessToken, expiresAt: this.accessTokenExpiration, userId: userId! }, t);
            await this.tokenQuery.createRefreshToken({ token: refreshToken, expiresAt: this.refreshTokenExpiration, userId: userId! }, t);

            return { status: 200, message: "The user registered successfully!", Access_Token: accessToken };

        });


    }

    public loginService = async (params: LoginService) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => { 

            const { username, password } = params;
            if (!username || !password) throw { status: 400, message: "The fields are requiered!" };

            const user = await this.userQuery.findUserByUsername(username);
            if (!user) throw { status: 404, message: "The user does not exists!" };

            const userId = user.getDataValue("id");
            const role = user.getDataValue("role");
            
            const checkToken = await this.tokenQuery.findAccessTokenByUserId(userId!);
            const expiration = checkToken?.getDataValue("expiresAt");
            if (checkToken && expiration! > new Date(Date.now())) throw { status: 400, message: "You are already login!" };
            
            const hashedPassword = user.getDataValue("password");
            const isMatch = await bcrypt.compare(password, hashedPassword);
            if (!isMatch) throw { status: 404, message: "The user does not exists!" };

            await this.tokenQuery.deleteTokensByUserId(userId!, t);
            const accessToken = this.jwt.generateAccessToken(userId!, username, role!);
            const refreshToken = this.jwt.generateRefreshToken(userId!, username, role!);

            await this.tokenQuery.createAccessToken({ token: accessToken, userId: userId!, expiresAt: this.accessTokenExpiration }, t);
            await this.tokenQuery.createRefreshToken({ token: refreshToken, userId: userId!, expiresAt: this.refreshTokenExpiration }, t);

            return { status: 200, message: "The user logged in successfully!", Access_Token: accessToken };

        });

    }

    public logoutService = async (username: string) => {
        
        return await this.database.sequelize.transaction(async (t: Transaction) => {

            if (!username) throw { status: 400, message: "The field is requiered!" };

            const user = await this.userQuery.findUserByUsername(username);
            if (!user) throw { status: 404, message: "User does not exists!" };

            const userId = user.getDataValue("id");
            await this.tokenQuery.deleteTokensByUserId(userId!, t);

            return { status: 200, message: "The user logged out successfully!" };
        });

    }

    public refreshTokenService = async (username: string) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            if (!username) throw { status: 400, message: "The field is requiered" };

            const user = await this.userQuery.findUserByUsername(username);
            if (!user) throw { status: 404, message: "User not found!" };

            const userId = user.getDataValue("id");
            const role = user.getDataValue("role");

            const checkAccessToken = await this.tokenQuery.findAccessTokenByUserId(userId!);
            const accessTokenExpiration = checkAccessToken?.getDataValue("expiresAt");

            if (checkAccessToken && accessTokenExpiration! > new Date(Date.now())) throw { status: 400, message: "User already login!" };

            const checkRefreshToken = await this.tokenQuery.findRefreshTokenByUserId(userId!);
            const refreshTokenExpiration = checkRefreshToken?.getDataValue("expiresAt");

            if (!checkRefreshToken || refreshTokenExpiration! < new Date(Date.now())) {

                await this.tokenQuery.deleteTokensByUserId(userId!, t);
                throw { status: 410, message: "You need to login again!" };

            }

            await this.tokenQuery.deleteAccessTokenByUserId(userId!, t);
            const accessToken = this.jwt.generateAccessToken(userId!, username, role!);
            await this.tokenQuery.createAccessToken({ userId: userId!, token: accessToken, expiresAt: this.accessTokenExpiration }, t);

            return { status: 200, message: "The token refreshed successfully!", Access_Token: accessToken };

        });

    }

}