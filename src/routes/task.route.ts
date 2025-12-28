import express, { Router } from 'express';
import { TaskAuthorization } from '../middleware/index';
import { TaskController } from '../controllers/task.controller';

export class TaskRouter {

    public router: Router
    private taskAuthorization: TaskAuthorization;
    private controller: TaskController;

    constructor () {

        this.router = express.Router();
        this.taskAuthorization = new TaskAuthorization();
        this.controller = new TaskController();
        this.initializeRoutes();

    }


    public initializeRoutes = () => {

        this.router.post("/create-task", this.taskAuthorization.authorization, this.controller.createTask);
        this.router.delete("/delete-task/:taskId", this.taskAuthorization.authorization, this.controller.deleteTask);
        this.router.put("/update-task", this.taskAuthorization.authorization, this.controller.updateTask);
        this.router.put("/change-status", this.taskAuthorization.taskStatusAuthorization, this.controller.changeStatus);

    }

}