import { Sequelize } from 'sequelize';
import { User, AccessToken, RefreshToken, Project, MemberShip, Invite, Task } from '../models/index.model';
import dotenv from 'dotenv';
dotenv.config();


export class Database {

    private static instance: Database | null = null;
    private constructor() {
        
        this.sequelize = new Sequelize(process.env.DB_NAME!, process.env.DB_USER!, process.env.DB_PASS!, {

            host: process.env.DB_HOST!,
            dialect: "mysql",
            logging: console.log

        });
        
        this.initializeModels();

    }

    public static getInstance(): Database {

        if (!Database.instance) {
            Database.instance = new Database();
        }
    
        return Database.instance;
    
    }

    public sequelize: Sequelize;

    public initializeModels = () => {

        User.initialize(this.sequelize);
        AccessToken.initialize(this.sequelize);
        RefreshToken.initialize(this.sequelize);
        Project.initialize(this.sequelize);
        MemberShip.initialize(this.sequelize);
        Invite.initialize(this.sequelize);
        Task.initialize(this.sequelize);

        const models = {User, AccessToken, RefreshToken, Project, MemberShip, Invite, Task};

        User.associate(models);
        AccessToken.associate(models);
        RefreshToken.associate(models);
        Project.associate(models);
        MemberShip.associate(models);
        Invite.associate(models);
        Task.associate(models);

    }

    public connection = async () => {

        await this.sequelize.authenticate();
        console.log("The database connection established!");

    }

    public sync = async () => {

        await this.sequelize.sync();
        console.log("The Models Syncronized Successfully!");

    }


}


export const database = Database.getInstance();
export { User, AccessToken, RefreshToken, Project, MemberShip, Invite, Task };