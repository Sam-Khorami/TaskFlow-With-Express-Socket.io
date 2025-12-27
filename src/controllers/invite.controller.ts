import { Request, Response } from 'express';
import { InviteService } from '../services/invite.service';
import { Server } from '../server/index';

export class InviteController {

    private inviteService: InviteService;

    constructor () {

        // const server = Server.getInstance();
        this.inviteService = new InviteService();

    }

    public sendInvite = async (request: Request, response: Response) => {

        try {

            const { projectId, receiverUsername } = request.body;
            const result = await this.inviteService.inviteService({ projectId, receiverUsername, request });

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }


    public acceptInvite = async (request: Request, response: Response) => {

        try {

            const { inviteId } = request.body;
            const result = await this.inviteService.acceptInviteService({ inviteId, request });

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status).json({ success: false, message: error.message }).end();

        }

    }


    public rejectInvite = async (request: Request, response: Response) => {

        try {

            const { inviteId } = request.body;
            const result = await this.inviteService.rejectInviteService({ inviteId, request });

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status).json({ success: false, message: error.message }).end();

        }

    }

}