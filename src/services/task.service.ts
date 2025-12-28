import { Transaction } from 'sequelize';
import { Database } from '../config/database';
import { TaskQuery } from '../dal/index.query';
import { CreateTaskService, UpdateTaskService, ChangeStatusService } from '../types/index.type';
import { response } from 'express';

export class TaskService {

    private database: Database;
    private taskQuery: TaskQuery;

    constructor () {

        this.database = Database.getInstance();
        this.taskQuery = TaskQuery.getInstance();

    }

    public createTaskService = async (params: CreateTaskService) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            const { name, request } = params;
            if (!name || !request) throw { status: 400, message: "The fields are requiered!" };

            const checkName = await this.taskQuery.findTaskByName(name);
            if (checkName) throw { status: 409, message: "Task already exists!" };

            const projectId = (request as any).project;
            const userId = (request as any).user.userId;

            await this.taskQuery.createTask(name, userId, projectId, t);

            return { status: 200, message: "The task created successfully!" };

        });

    }

    public deleteTaskService = async (taskId: number) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            if (!taskId) throw { status: 400, message: "The field is requiered!" };

            const checkTask = await this.taskQuery.findTaskById(taskId);
            if (!checkTask) throw { status: 404, message: "Task Not Found!" };

            await this.taskQuery.deleteTaskById(taskId, t);

            return { status: 201, message: "Task Deleted Successfully!" };

        });

    }

    public updateTaskService = async (params: UpdateTaskService) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            const { newName, previousName } = params;
            if (!previousName || !newName) throw { status: 400, message: "The fields are requiered!" };

            const checkDB = await this.taskQuery.findTaskByName(previousName);
            if (!checkDB) throw { status: 404, message: "Task Not Found!" };

            await this.taskQuery.updateTaskByName(previousName, newName, t);

            return { status: 200, message: `The ${previousName} task changed to ${newName} successfully!` };

        });

    }

    public changeStatusService = async (params: ChangeStatusService) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            const { taskName, status } = params;
            if (!taskName || !status) throw { status: 400, message: "The fields are requiered!" };

            const statuses = ["todo", "in_progress", "done"];
            if (!statuses.includes(status)) throw { status: 400, message: "The status is wrong!" };

            const checkTask = await this.taskQuery.findTaskByName(taskName);
            if (!checkTask) throw { status: 404, message: "Task Not Found!" };

            await this.taskQuery.updateTaskByNameForStatus(taskName, status, t);

            return { status: 200, message: "The status updated successfully!" };

        });

    }


}