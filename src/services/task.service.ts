import { Transaction } from 'sequelize';
import { Database } from '../config/database';
import { CreateTaskService } from '../types/index.type';
import { TaskQuery } from '../dal/index.query';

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

}