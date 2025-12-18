import express, { Router } from 'express';
import { AccountController } from '../controllers/account.controller';

export class AccountRoute {

    public router: Router;
    private controller: AccountController;

    constructor () {

        this.router = express.Router();
        this.controller = new AccountController();
        this.initializeRoutes();

    }


    public initializeRoutes = () => {

        this.router.post("/signup", this.controller.signUp);
        this.router.post("/login", this.controller.login);
        this.router.post("/logout", this.controller.logout);
        this.router.post("/refresh-token", this.controller.refreshToken);

    }

}