import express, { Router } from 'express';
import { UserAuthorization, OwnerAuthorization } from '../middleware/index';
import { ProjectController } from '../controllers/project.controller';

export class ProjectRoute {

    public router: Router;
    private controller: ProjectController;
    private userAuthorization: UserAuthorization;
    private ownerAuthorization: OwnerAuthorization;

    constructor () {

        this.router = express.Router();
        this.controller = new ProjectController();
        this.userAuthorization = new UserAuthorization();
        this.ownerAuthorization = new OwnerAuthorization();
        this.initializeRoute();

    }

    public initializeRoute = () => {

        this.router.post("/create-project", this.userAuthorization.authorization, this.controller.createProject);
        this.router.delete("/delete-project/:projectId", this.ownerAuthorization.authorization, this.controller.deleteProject);

    }

}