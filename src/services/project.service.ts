import { Transaction } from 'sequelize';
import { Database } from '../config/database';
import { ProjectQuery, MemberShipQuery } from '../dal/index.query';
import { CreateProjectService } from '../types/index.type';

export class Services {

    private database: Database;
    private projectQuery: ProjectQuery;
    private memberQuery: MemberShipQuery;

    constructor() {

        this.database = Database.getInstance();
        this.projectQuery = ProjectQuery.getInstance();
        this.memberQuery = MemberShipQuery.getInstance();

    }

    public createProjectService = async (params: CreateProjectService) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

                const { name, description, request } = params;
                if (!name || !description || !request) throw { status: 400, message: "The fields are requiered!" };

                const checkDB = await this.projectQuery.findProjectByName(name);
                if (checkDB) throw { status: 409, message: "The project already exists!" };

                const user = (request as any).user;
                const userId = user.userId;
                const username = user.username;
                
                const project = await this.projectQuery.createProject({ name, description, ownerId: userId }, t);
                const projectId = project.getDataValue("id");

                await this.memberQuery.createMembership({ memberName: username, memberRole: "owner", ownerName: username, projectName: name, projectId: projectId!, memberId: userId, ownerId: userId }, t);

                return { status: 200, message: "The project generated successfully!" };

        });

    }

    public deleteProject = async (projectId: number) => {

        return await this.database.sequelize.transaction(async (t: Transaction) => {

            if (!projectId) throw { status: 400, message: "The field is requiered!" };

            const checkDB = await this.projectQuery.findProjectById(projectId);
            if (!checkDB) throw { status: 404, message: "Project Not Found!" };

            await this.projectQuery.deleteProjectById(projectId, t);

            return { status: 204, message: "The project deleted successfully!" };

        });

    }

}