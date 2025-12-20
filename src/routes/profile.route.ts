import express, { Router } from 'express';
import { UserAuthorization } from '../middleware/userAuthorization';
import { ProfileController } from '../controllers/profile.controller';

export class ProfileRoute {

    public router: Router;
    private controller: ProfileController; 
    private userAuthorization: UserAuthorization;
     
    constructor() {

        this.router = express.Router();
        this.controller = new ProfileController();
        this.userAuthorization = new UserAuthorization();
        this.initializeRoute();

    }

    public initializeRoute = () => {

        this.router.put("/update-username-profile", this.userAuthorization.authorization, this.controller.updateProfileUsername);
        this.router.put("/update-password-profile", this.userAuthorization.authorization, this.controller.updateProfilePassword);
        this.router.delete("/delete-user", this.userAuthorization.authorization, this.controller.deleteUser);

    }

}