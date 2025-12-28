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

    public deleteTask = async (request: Request, response: Response) => {

        try {

            const { taskId } = request.params;
            const id = parseInt(taskId!);
            const result = await this.taskService.deleteTaskService(id);

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status).json({ success: false, message: error.message }).end();

        }

    }

    public updateTask = async (request: Request, response: Response) => {

        try {

            const { previousName, newName } = request.body;
            const result = await this.taskService.updateTaskService({ newName, previousName });

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }

    public changeStatus = async(request: Request, response: Response) => {

        try {

            const { taskName, status } = request.body;
            const result = await this.taskService.changeStatusService({ taskName, status });
            
            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }

}