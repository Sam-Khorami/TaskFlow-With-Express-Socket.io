import { Socket } from 'socket.io';


export class SocketEvents {

    public onConnection = (socket: Socket) => {

        const userId = socket.data.user.userId;
        socket.join(this.userRoom(userId));
        console.log(`User ${userId} joined socket room`);

    }

    public onDisconnect = (socket: Socket) => {

        const userId = socket.data.user.id;
        console.log(`User ${userId} disconnected`);

    }

    public userRoom = (userId: number) => {
        return `user:${userId}`;
    }

}