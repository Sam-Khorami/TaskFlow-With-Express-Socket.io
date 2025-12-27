import { Transaction } from 'sequelize';
import { createInvite } from '../types/index.type';
import { Invite, Database } from '../config/database';


export class InviteQuery {

    private static instance: InviteQuery | undefined;
    private database: Database;

    private constructor () {

        this.database = Database.getInstance();

    }

    public static getInstance = () => {

        if (!InviteQuery.instance) InviteQuery.instance = new InviteQuery();
        return InviteQuery.instance;

    }

    public createInvite = async (params: createInvite, transaction: Transaction) => {

        const { projectId, senderId, receiverId } = params;
        return await Invite.create({ projectId, senderId, receiverId }, { transaction });

    }

    public findInviteById = async (inviteId: number) => {

        return await Invite.findByPk(inviteId);

    }

    public updateInviteByInviteId = async (inviteId: number, status: "accepted" | "rejected" | "pending") => {

        return await Invite.update({ status: status }, { where: { id: inviteId } })

    }

}