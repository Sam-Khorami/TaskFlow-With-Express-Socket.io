import { Transaction } from 'sequelize';
import { MemberShip } from '../config/database';
import { createMembership } from '../types/index.type';


export class MemberShipQuery {

    private static instance: MemberShipQuery | undefined;

    public static getInstance = () => {

        if (!MemberShipQuery.instance) MemberShipQuery.instance = new MemberShipQuery();
        return MemberShipQuery.instance;
        
    }

    public createMembership = async (params: createMembership, transaction: Transaction) => {

        const { memberName, memberRole, ownerName, projectId, projectName, memberId, ownerId } = params;
        return await MemberShip.create({ memberName, ownerName, projectName, memberId: memberId!, memberRole, ownerId: ownerId!, projectId }, {transaction});

    }

}