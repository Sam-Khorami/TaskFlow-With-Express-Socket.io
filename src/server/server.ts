import bodyParser from 'body-parser';
import { HttpServer } from './http.server';
import { AdminUser } from '../utils/index';
import { SocketManager } from '../io/index';
import { database } from '../config/database';
import { SocketServer } from './socket.server';
import express, { Application } from 'express';
import { AppContext } from '../core/app.context';
import { MainRoute } from '../routes/index.route';
import dotenv from 'dotenv';
dotenv.config();


export class Server {

    private static instance: Server | undefined; 
    private app: Application;
    private port: string | number;
    private adminUser: AdminUser;
    private route: MainRoute;
    private httpServer: HttpServer;
    public socketManager: SocketManager;
    private socketServer: SocketServer;

    private constructor () {

        this.app = express();
        this.port = process.env.PORT!;
        this.adminUser = new AdminUser();
        this.route = new MainRoute();
        this.httpServer = new HttpServer(this.app);
        this.socketServer = new SocketServer(this.httpServer.server);
        this.socketManager = new SocketManager(this.socketServer.io)
        AppContext.setSocketManager(this.socketManager);
        this.initializeMiddleware();
        this.initializeRoutes();

    }

    public static getInstance = () => {

        if (!Server.instance) {
            Server.instance = new Server();
        }

        return Server.instance;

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

            this.httpServer.listen(this.port, () => {
                console.log(`The server is running on http://localhost:${this.port}`);
            });

        }

        catch(error) {

            console.log(error);
            return process.exit(1);

        }

    }

}