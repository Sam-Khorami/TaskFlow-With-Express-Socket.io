import { Server, Socket } from 'socket.io';
import { SocketEvents, SocketAuthorization } from './index';


export class SocketManager {

    private socketAuthorization: SocketAuthorization;
    private socketEvents: SocketEvents;

    constructor (private io: Server) {

        this.socketAuthorization = new SocketAuthorization();
        this.socketEvents = new SocketEvents();
        this.registerMiddleware();
        this.registerConnection();

    }

    private registerMiddleware = () => {

        this.io.use(this.socketAuthorization.socketAuthorization);

    }

    private registerConnection = () => {

        this.io.on("connection", (socket: Socket) => {

            this.socketEvents.onConnection(socket);

            socket.on("disconnect", () => {

                this.socketEvents.onDisconnect(socket);

            });
        
        });

    }

    public notifyUser(userId: number, event: string, payload: any): void {

        console.log(userId);
        console.log(payload);

        console.log(`User ${userId} joined room: ${this.userRoom(userId)}`);

        this.io.to(this.userRoom(userId)).emit(event, payload);

    }

    private userRoom(userId: number): string {

        return `user:${userId}`;

    }

}