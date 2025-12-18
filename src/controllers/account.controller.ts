import { Request, Response } from 'express';
import { Services } from '../services/account.service';


export class AccountController {

    private services: Services;

    constructor () {

        this.services = new Services();

    }

    public signUp = async (request: Request, response: Response) => {

        try {

            const { username, password } = request.body;
            const result = await this.services.signUpService({ username, password });

            return response.status(result.status).json({ success: true, message: result.message, Access_Token: result.Access_Token }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }


    public login = async (request: Request, response: Response) => {

        try {

            const { username, password } = request.body;
            const result = await this.services.loginService({ username, password });

            return response.status(result.status).json({ success: true, message: result.message, Access_Token: result.Access_Token }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status || 500).json({ success: false, message: error.message }).end();

        }

    }


    public logout = async (request: Request, response: Response) => {

        try {

            const { username } = request.body;
            const result = await this.services.logoutService(username);

            return response.status(result.status).json({ success: true, message: result.message }).end();

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status).json({ success: false, message: error.message }).end();

        }

    }


    public refreshToken = async (request: Request, response: Response) => {

        try {

            const { username } = request.body;
            const result = await this.services.refreshTokenService(username);

            return response.status(result.status).json({ success: true, message: result.message, Access_Token: result.Access_Token }).end(); 

        }

        catch(error: any) {

            console.log(error);
            return response.status(error.status).json({ success: false, message: error.message }).end();

        }

    }

}