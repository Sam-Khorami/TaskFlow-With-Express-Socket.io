import http from 'http';
import { Application } from 'express';


export class HttpServer {

    public server: http.Server;

    constructor (app: Application) {

        this.server = http.createServer(app);

    }

    public listen = (port: number | string, callback: () => void) => {

        this.server.listen(port, callback);

    }

}