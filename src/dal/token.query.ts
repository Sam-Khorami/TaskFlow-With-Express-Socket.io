import { Transaction } from 'sequelize';
import { AccessToken, RefreshToken } from '../config/database';
import { createAccessToken, createRefreshToken, deleteTokens } from '../types/index.type';

export class TokenQuery {

    private static instance: TokenQuery | undefined;

    public static getInstance = () => {

        if (!TokenQuery.instance) TokenQuery.instance = new TokenQuery();
        return TokenQuery.instance;

    }

    public findAccessTokenByToken = async (token: string) => {

        return await AccessToken.findOne({ where: { token } });

    }

    public findRefreshTokenByToken = async (token: string) => {

        return await RefreshToken.findOne({ where: { token } });

    }

    public findAccessTokenByUserId = async (userId: number) => {

        return await AccessToken.findOne({where: { userId }});

    }

    public findRefreshTokenByUserId = async (userId: number) => {

        return await RefreshToken.findOne({where: { userId }});

    }

    public createAccessToken = async (params: createAccessToken, transaction: Transaction) => {

        const { token, userId, expiresAt } = params;
        return await AccessToken.create({ token, userId, expiresAt }, { transaction });

    }

    public createRefreshToken = async (params: createRefreshToken, transaction: Transaction) => {

        const { token, userId, expiresAt } = params;
        return await RefreshToken.create({ token, userId, expiresAt }, { transaction });

    }

    public deleteTokensByUserId = async (userId: number, transaction: Transaction) => {

        await AccessToken.destroy({ where: { userId }, transaction });
        await RefreshToken.destroy({ where: { userId }, transaction });

    }

    public deleteTokens = async (params: deleteTokens, transaction: Transaction) => {

        const { accessToken, refreshToken } = params;
        await AccessToken.destroy({ where: { token: accessToken }, transaction });
        await RefreshToken.destroy({ where: { token: refreshToken }, transaction });

    }

    public deleteAccessTokenByToken = async (token: string, transaction: Transaction) => {

        return await AccessToken.destroy({ where: { token }, transaction });

    }

    public deleteAccessTokenByUserId = async (userId: number, transaction: Transaction) => {

        return await AccessToken.destroy({ where: { userId }, transaction });

    }

    public deleteRefreshTokenByUserId = async (userId: number, transaction: Transaction) => {

        return await RefreshToken.destroy({ where: { userId }, transaction });

    }

    public deleteRefreshTokenByToken = async (token: string, transaction: Transaction) => {

        return await RefreshToken.destroy({ where: { token }, transaction });

    }

}