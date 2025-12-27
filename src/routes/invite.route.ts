import express, { Router } from 'express';
import { InviteController } from '../controllers/invite.controller';
import { OwnerAuthorization, UserAuthorization } from '../middleware/index';


export class InviteRoute {

    public router: Router
    private controller: InviteController;
    private ownerAuthorization: OwnerAuthorization;
    private userAuthorization: UserAuthorization;

    constructor () {

        this.router = express.Router();
        this.controller = new InviteController();
        this.ownerAuthorization = new OwnerAuthorization();
        this.userAuthorization = new UserAuthorization();
        this.initializeRoutes();

    }

    public initializeRoutes = () => {

        this.router.post("/send-invite", this.ownerAuthorization.authorization, this.controller.sendInvite);
        this.router.post("/accept-invite", this.userAuthorization.authorization, this.controller.acceptInvite);
        this.router.post("/reject-invite", this.userAuthorization.authorization, this.controller.rejectInvite);

    }

}