import { SocketManager } from '../io/socket.manager';


export class AppContext {

    private static socketManager: SocketManager;

    public static setSocketManager(manager: SocketManager) {

        this.socketManager = manager;

    }

    public static getSocketManager() {

        if (!this.socketManager) {

            throw new Error("SocketManager not initialized");

        }

        return this.socketManager;

    }

}
