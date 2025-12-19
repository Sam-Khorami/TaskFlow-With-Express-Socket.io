import express, { Router } from 'express';
import { Authorization } from '../middleware/userAuthorization';
import { ProfileController } from '../controllers/profile.controller';

export class ProfileRoute {

    public router: Router;
    private controller: ProfileController; 
    private authorization: Authorization;
     
    constructor() {

        this.router = express.Router();
        this.controller = new ProfileController();
        this.authorization = new Authorization();
        this.initializeRoute();

    }

    public initializeRoute = () => {

        this.router.put("/update-username-profile", this.authorization.authorization, this.controller.updateProfileUsername);
        this.router.put("/update-password-profile", this.authorization.authorization, this.controller.updateProfilePassword);
        this.router.delete("/delete-user", this.authorization.authorization, this.controller.deleteUser);

    }

}