import { Transaction } from 'sequelize';
import { User } from '../config/database';
import { createUserByDefaultQuery, createUserQuery } from '../types/index.type';

export class UserQuery {

    private static instance: UserQuery;

    public static getInstance = () => {

        if (!UserQuery.instance) UserQuery.instance = new UserQuery();
        return UserQuery.instance;

    }

    public findUserById = async (id: number) => {

        return await User.findByPk(id);

    }

    public findUserByUsername = async (username: string) => {

        return await User.findOne({ where: { username } });

    }

    public createUserByDefault = async (params: createUserByDefaultQuery, transaction: Transaction) => {

        const { username, password } = params;
        return await User.create({ username, password }, { transaction });

    }

    public createUser = async (params: createUserQuery, transaction: Transaction) => {

        const { username, password, role } = params;
        return await User.create({ username, password, role }, { transaction });

    }

    public updateUserByUsername = async (previousUsername: string, newUsername: string, transaction: Transaction) => {

        return await User.update({ username: newUsername }, { where: { username: previousUsername }, transaction });

    }

    public updatePasswordByUsername = async (username: string, newPassword: string) => {

        return await User.update({ password: newPassword }, { where: { username } });

    }

    public deleteUserByUsername = async (username: string, transaction: Transaction) => {

        return await User.destroy({ where: { username }, transaction });

    }

}