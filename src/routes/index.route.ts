import express, { Router } from 'express';
import { AccountRoute } from './account.route';
import { ProfileRoute } from './profile.route';

export class MainRoute {

    public route: Router;
    private accountRoute: AccountRoute;
    private profileRoute: ProfileRoute;

    constructor () {

        this.route = express.Router();
        this.accountRoute = new AccountRoute();
        this.profileRoute = new ProfileRoute();
        this.initialize();

    }

    public initialize = () => {

        this.route.use(this.accountRoute.router);
        this.route.use(this.profileRoute.router);

    }

}