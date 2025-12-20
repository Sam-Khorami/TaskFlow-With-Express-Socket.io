import express, { Router } from 'express';
import { AccountRoute } from './account.route';
import { ProfileRoute } from './profile.route';
import { ProjectRoute } from './project.route';

export class MainRoute {

    public route: Router;
    private accountRoute: AccountRoute;
    private profileRoute: ProfileRoute;
    private projectRoute: ProjectRoute;

    constructor () {

        this.route = express.Router();
        this.accountRoute = new AccountRoute();
        this.profileRoute = new ProfileRoute();
        this.projectRoute = new ProjectRoute();
        this.initialize();

    }

    public initialize = () => {

        this.route.use(this.accountRoute.router);
        this.route.use(this.profileRoute.router);
        this.route.use(this.projectRoute.router);

    }

}