import express, { Application } from 'express';
import bodyParser from 'body-parser';
import { database } from '../config/database';
import { AdminUser } from '../utils/index';
import { MainRoute } from '../routes/index.route'
import dotenv from 'dotenv';
dotenv.config();


export class Server {

    private app: Application;
    private port: string | number;
    private adminUser: AdminUser;
    private route: MainRoute;

    constructor () {

        this.app = express();
        this.port = process.env.PORT!;
        this.adminUser = new AdminUser();
        this.route = new MainRoute();
        this.initializeMiddleware();
        this.initializeRoutes();

    }


    public initializeMiddleware = () => {

        this.app.use(bodyParser.json());
        this.app.use(bodyParser.urlencoded({ extended: true }));

    }


    public initializeRoutes = () => {

        this.app.use(this.route.route);

    }

    public startServer = async () => {

        try {

            await database.connection();
            await database.sync();

            await this.adminUser.generateAdminUser();

            this.app.listen(this.port, () => {
                console.log(`The server is running on http://localhost:${this.port}`);
            });

        }

        catch(error) {

            console.log(error);
            return process.exit(1);

        }

    }

}