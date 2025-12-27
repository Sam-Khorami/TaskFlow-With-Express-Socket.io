import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import { User } from '../config/database';
dotenv.config();


export class AdminUser {

    private adminUsername: string;
    private adminPassword: string;
    private adminRole: string;

    constructor () {

        this.adminUsername = process.env.ADMIN_USERNAME!;
        this.adminPassword = process.env.ADMIN_PASSWORD!;
        this.adminRole = process.env.ADMIN_ROLE!;

    }

    public generateAdminUser = async () => {

        try {

            const checkDB = await User.findOne({ where: { username: this.adminUsername } });
            if (checkDB) return console.log("The admin user exists!");

            const hashedPassword = await bcrypt.hash(this.adminPassword, 12);
            await User.create({ username: this.adminUsername, password: hashedPassword, role: "admin" });
            return console.log("The admin user created successfully!");

        }

        catch(error) {

            console.log(error);
            return process.exit(1); 

        }

    }

}