import { Transaction } from 'sequelize';
import { Project } from '../config/database';
import { createProject } from '../types/index.type';


export class ProjectQuery {

    private static instance: ProjectQuery;

    public static getInstance = () => {

        if (!ProjectQuery.instance) ProjectQuery.instance = new ProjectQuery();
        return ProjectQuery.instance;

    }

    public findProjectByName = async (name: string) => {

        return await Project.findOne({ where: { name } });

    }

    public findProjectById = async (id: number) => {

        return await Project.findOne({ where: { id } });

    }

    public findProjectByUserIdAndProjectId = async (ownerId: number, projectId: number) => {

        return await Project.findOne({ where: { ownerId, id: projectId } });

    }

    public deleteProjectById = async (id: number, transaction: Transaction) => {

        return await Project.destroy({ where: { id }, transaction });

    }

    public createProject = async (params: createProject, transaction: Transaction) => {

        const { name, description, ownerId } = params;
        return await Project.create({ name, description, ownerId }, {transaction});

    }

}