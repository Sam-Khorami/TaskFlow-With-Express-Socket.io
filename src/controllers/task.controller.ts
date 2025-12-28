import { Request, Response } from 'express';
import { TaskService } from '../services/task.service';

export class TaskController {

    private taskService: TaskService;

    constructor () {

        this.taskService = new TaskService();

    }

    public createTask = async (request: Request, response: Response) => {

        try {

            const { name } = request.body;
            const result = await this.taskService.createTaskService({ name, request });

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }

}