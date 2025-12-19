import { Request, Response } from 'express';
import { Services } from '../services/profile.service';

export class ProfileController {

    private services: Services;

    constructor () {

        this.services = new Services();

    }

    public updateProfileUsername = async (request: Request, response: Response) => {

        try {

            const { previousUsername, password, newUsername } = request.body;
            const result = await this.services.updateProfileUsernameService({ previousUsername, password, newUsername });

            return response.status(result.status).json({ success: true, message: result.message, Access_Token: result.Access_Token }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }

    public updateProfilePassword = async (request: Request, response: Response) => {

        try {

            const { username, previousPassword, newPassword } = request.body;
            const result = await this.services.updateProfilePasswordService({ username, previousPassword, newPassword });

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }

    public deleteUser = async (request: Request, response: Response) => {

        try {

            const { username, password } = request.body;
            const result = await this.services.deleteUserService({ username, password });

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }


}