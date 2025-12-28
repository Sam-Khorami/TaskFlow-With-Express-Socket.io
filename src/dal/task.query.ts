import { Transaction } from 'sequelize';
import { Task } from '../config/database';
import { TaskStatus } from '../types/index.type';

export class TaskQuery {

    private static instance: TaskQuery | undefined;

    public static getInstance = () => {

        if (!TaskQuery.instance) TaskQuery.instance = new TaskQuery();
        return TaskQuery.instance;

    }

    public findTaskById = async (taskId: number) => {

        return await Task.findByPk(taskId);

    }

    public findTaskByName = async (name: string) => {

        return await Task.findOne({ where: { name } });

    }

    public findTaskByOwnerId = async (ownerId: number) => {

        return await Task.findOne({ where: { ownerId } });

    }

    public findTaskByProjectId = async (projectId: number) => {

        return await Task.findOne({ where: { projectId } });

    }

    public createTask = async (name: string, ownerId: number, projectId: number, transaction: Transaction) => {

        return Task.create({ name, ownerId, projectId }, {transaction});

    }

    public deleteTaskById = async (taskId: number, transaction: Transaction) => {

        return await Task.destroy({ where: { id: taskId }, transaction });

    }

    public updateTaskByName = async (previousName: string, newName: string, transaction: Transaction) => {

        return await Task.update({ name: newName }, { where: { name: previousName }, transaction });

    }

    public updateTaskByNameForStatus = async (taskName: string, status: TaskStatus, transaction: Transaction) => {

        return await Task.update({ status }, { where: { name: taskName }, transaction });

    }

}