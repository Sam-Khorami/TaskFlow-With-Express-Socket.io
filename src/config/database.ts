import { Sequelize } from 'sequelize';
import { User, AccessToken, RefreshToken, Project, MemberShip } from '../models/index.model';
import dotenv from 'dotenv';
dotenv.config();


export class Database {

    public sequelize: Sequelize;

    constructor() {

        this.sequelize = new Sequelize(process.env.DB_NAME!, process.env.DB_USER!, process.env.DB_PASS!, {

            host: process.env.DB_HOST!,
            dialect: "mysql",
            logging: console.log

        });
        this.initializeModels();

    }


    public initializeModels = () => {

        User.initialize(this.sequelize);
        AccessToken.initialize(this.sequelize);
        RefreshToken.initialize(this.sequelize);
        Project.initialize(this.sequelize);
        MemberShip.initialize(this.sequelize);

        User.associate({AccessToken, RefreshToken, Project, MemberShip });
        AccessToken.associate({User});
        RefreshToken.associate({User});
        Project.associate({User, MemberShip});
        MemberShip.associate({User, Project});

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


export const database = new Database();
export { User, AccessToken, RefreshToken, Project, MemberShip };