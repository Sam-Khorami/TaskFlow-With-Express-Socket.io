import bcrypt from 'bcrypt';
import { Jwt } from '../utils/index';
import { Transaction } from 'sequelize';
import { Database } from '../config/database';
import { TokenQuery, UserQuery } from '../dal/index.query';
import { UpdateProfileUsernameService, UpdateProfilePasswordService, DeleteUserService } from '../types/index.type';


export class Services {

    private userQuery: UserQuery;
    private tokenQuery: TokenQuery;
    private jwt: Jwt;
    private database: Database;
    private accessTokenExpiration: Date;
    private refreshTokenExpiration: Date;

    constructor () {

        this.userQuery = UserQuery.getInstance();
        this.tokenQuery = TokenQuery.getInstance();
        this.jwt = Jwt.getInstance();
        this.database = Database.getInstance();
        this.accessTokenExpiration = new Date(Date.now() + 10 * 60 * 1000);
        this.refreshTokenExpiration = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    }

    public updateProfileUsernameService = async (params: UpdateProfileUsernameService) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            const { previousUsername, password, newUsername } = params;
            if (!previousUsername || !password || !newUsername) throw { status: 400, message: "The fields are requiered!" };

            const user = await this.userQuery.findUserByUsername(previousUsername);
            if (!user) throw { status: 404, message: "User not found!" };

            const hashedPassword = user.getDataValue("password");
            const userId = user.getDataValue("id");
            const role = user.getDataValue("role");

            const isMatch = await bcrypt.compare(password, hashedPassword);
            if (!isMatch) throw { status: 400, message: "something went wrong!" };

            await this.tokenQuery.deleteTokensByUserId(userId!, t);
            await this.userQuery.updateUserByUsername(previousUsername, newUsername, t);

            const accessToken = this.jwt.generateAccessToken(userId!, newUsername, role!);
            const refreshToken = this.jwt.generateRefreshToken(userId!, newUsername, role!);

            await this.tokenQuery.createAccessToken({ token: accessToken, expiresAt: this.accessTokenExpiration, userId: userId! }, t);
            await this.tokenQuery.createRefreshToken({ token: refreshToken, expiresAt: this.refreshTokenExpiration, userId: userId! }, t);

            return { status: 200, message: "The username updated successfully!", Access_Token: accessToken };

        })

    }

    public updateProfilePasswordService = async (params: UpdateProfilePasswordService) => {

        const { username, previousPassword, newPassword } = params;
        if (!username || !previousPassword || !newPassword) throw { status: 400, message: "The fields are requiered!" };

        const user = await this.userQuery.findUserByUsername(username);
        if (!user) throw { status: 404, message: "The user does not exists!" };

        const hashedPassword = user.getDataValue("password");
        const isMatch = await bcrypt.compare(previousPassword, hashedPassword);
        if (!isMatch) throw { status: 400, message: "The user does not exists!" };

        const password = await bcrypt.hash(newPassword, 12);
        await this.userQuery.updatePasswordByUsername(username, password);

        return { status: 200, message: "Password changed successfully!" };

    }

    public deleteUserService = async (params: DeleteUserService) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            const { username, password } = params;
            if (!username || !password) throw { status: 400, message: "The fields are requiered!" };

            const user = await this.userQuery.findUserByUsername(username);
            if (!user) throw { status: 404, message: "User not found!" };

            const hashedPassword = user.getDataValue("password");
            const userId = user.getDataValue("id");

            const isMatch = await bcrypt.compare(password, hashedPassword);
            if (!isMatch) throw { status: 404, message: "User not found!" };

            await this.userQuery.deleteUserByUsername(username, t);
            await this.tokenQuery.deleteTokensByUserId(userId!, t);

            return { status: 200, message: "The user deleted successfully!" };

        })

    }

}