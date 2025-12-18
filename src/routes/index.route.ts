import express, { Router } from 'express';
import { AccountRoute } from './account.route';


export class MainRoute {

    public route: Router;
    private accountRoute: AccountRoute;

    constructor () {

        this.route = express.Router();
        this.accountRoute = new AccountRoute();
        this.initialize();

    }

    public initialize = () => {

        this.route.use(this.accountRoute.router);

    }

}