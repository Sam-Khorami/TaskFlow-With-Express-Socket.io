import { Transaction } from 'sequelize';
import { SocketManager } from '../io/index';
import { Database } from '../config/database';
import { AppContext } from '../core/app.context';
import { UserQuery, ProjectQuery, InviteQuery, MemberShipQuery } from '../dal/index.query';
import { SendInviteService, AcceptInviteService, RejectInviteService } from '../types/index.type';

export class InviteService {

    private userQuery: UserQuery;
    private projectQuery: ProjectQuery;
    private memberShipQuery: MemberShipQuery;
    private InviteQuery: InviteQuery;
    private database: Database;

    constructor () {

        this.userQuery = UserQuery.getInstance();
        this.projectQuery = ProjectQuery.getInstance();
        this.memberShipQuery = MemberShipQuery.getInstance();
        this.InviteQuery = InviteQuery.getInstance();
        this.database = Database.getInstance();
        
    }

    public inviteService = async (params: SendInviteService) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            const { projectId, receiverUsername, request } = params;
            if (!projectId || !receiverUsername || !request) throw { status: 400, message: "The fields are requiered!" };

            const ownerId = (request as any).user.userId;
            const user = await this.userQuery.findUserById(ownerId);
            const senderUsername = user?.getDataValue("username");

            const receiver = await this.userQuery.findUserByUsername(receiverUsername);
            if (!receiver) throw { status: 400, message: "Receiver Not Found!" };

            const project = await this.projectQuery.findProjectById(projectId);
            if (!project) throw { status: 400, message: "Project Not Found" };
            const projectName = project.getDataValue("name");

            const receiverId = receiver.getDataValue("id");
            const invite = await this.InviteQuery.createInvite({ projectId, senderId: ownerId, receiverId: receiverId! }, t);
            const inviteId = invite.getDataValue("id");

            const socketManager = AppContext.getSocketManager();
            socketManager.notifyUser(receiverId!, "New_Message", {inviteId, projectId, projectName, senderUsername: senderUsername});

            return { status: 201, message: "Invite has sent successfully!" };

        });

    }

    public acceptInviteService = async (params: AcceptInviteService) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            const { inviteId, request } = params;
            if (!inviteId || !request) throw { status: 400, message: "The fields are requiered!" };
            
            const userId = (request as any).user.userId;
            
            const user = await this.userQuery.findUserById(userId);
            const memberName = user?.getDataValue("username");

            const invite = await this.InviteQuery.findInviteById(inviteId);
            const receiverId = invite?.getDataValue("receiverId");
            const projectId = invite?.getDataValue("projectId");

            const project = await this.projectQuery.findProjectById(projectId!);
            const projectName = project?.getDataValue("name");
            const ownerId = project?.getDataValue("ownerId");

            const checkDB = await this.userQuery.findUserById(ownerId!);
            const ownerUsername = checkDB?.getDataValue("username");

            if (!invite || receiverId !== userId) throw { status: 400, message: "Invite Not Found!" };
            await this.InviteQuery.updateInviteByInviteId(inviteId, "accepted");

            await this.memberShipQuery.createMembership({ projectId: projectId!, memberId: userId, memberRole: "member", memberName: memberName!, projectName: projectName!, ownerId: ownerId!, ownerName: ownerUsername! }, t);

            return { status: 200, message: "The invite accepted!" };

        });

    }

    public rejectInviteService = async (params: RejectInviteService) => {

        const { inviteId, request } = params;
        if (!inviteId || !request) throw { status: 400, message: "The fields are requiered!" };

        const userId = (request as any).user.userId;

        const user = await this.userQuery.findUserById(userId);
        if (!user) throw { status: 404, message: "User not found!" };

        const invite = await this.InviteQuery.findInviteById(inviteId);
        if (!invite) throw { status: 400, message: "Invite not found!" };

        await this.InviteQuery.updateInviteByInviteId(inviteId, "rejected");

        return { status: 200, message: "The invite rejected!" };

    }

}