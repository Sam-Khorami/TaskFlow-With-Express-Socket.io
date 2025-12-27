import { Server } from 'socket.io';
import http from 'http';

export class SocketServer {

    public io: Server;

    constructor (server: http.Server) {

        this.io = new Server(server, {
            cors: {
                origin: "*"
            }
        });

    }

}