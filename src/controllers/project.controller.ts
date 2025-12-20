import { Request, Response } from 'express';
import { Services } from '../services/project.service';

export class ProjectController {

    private services: Services;

    constructor () {

        this.services = new Services();

    }

    public createProject = async (request: Request, response: Response) => {

        try {

            const { name, description } = request.body;
            const result = await this.services.createProjectService({ name, description, request });

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }

    public deleteProject = async (request: Request, response: Response) => {

        try {

            const { projectId } = request.params;
            const result = await this.services.deleteProject(parseInt(projectId!));

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }

}