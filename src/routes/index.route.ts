import express, { Router } from 'express';
import { InviteRoute } from './invite.route';
import { AccountRoute } from './account.route';
import { ProfileRoute } from './profile.route';
import { ProjectRoute } from './project.route';

export class MainRoute {

    public route: Router;
    private accountRoute: AccountRoute;
    private profileRoute: ProfileRoute;
    private projectRoute: ProjectRoute;
    private inviteRoute: InviteRoute;

    constructor () {

        this.route = express.Router();
        this.accountRoute = new AccountRoute();
        this.profileRoute = new ProfileRoute();
        this.projectRoute = new ProjectRoute();
        this.inviteRoute = new InviteRoute();
        this.initialize();

    }

    public initialize = () => {

        this.route.use(this.accountRoute.router);
        this.route.use(this.profileRoute.router);
        this.route.use(this.projectRoute.router);
        this.route.use(this.inviteRoute.router);

    }

}