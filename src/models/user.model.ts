import { DataTypes, Sequelize, Model, Optional } from 'sequelize';
import { UserModel } from '../types/index.type';


interface UserModelCreation extends Optional<UserModel, "id" | "memberShip" | "role"> {};


export class User extends Model<UserModel, UserModelCreation> implements UserModel {

    public id!: number;
    public username!: string;
    public password!: string;
    public role!: "user" | "admin";
    public memberShip!: "owner" | "member" | "none";
    
    public static initialize = (sequelize: Sequelize) => {

        User.init({

            id: {

                type: DataTypes.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true

            },

            username: {

                type: DataTypes.STRING,
                allowNull: false,
                unique: true

            },

            password: {

                type: DataTypes.STRING,
                allowNull: false

            },

            role: {

                type: DataTypes.STRING,
                allowNull: false,
                defaultValue: "user"                

            },

            memberShip: {

                type: DataTypes.STRING,
                allowNull: false,
                defaultValue: "none"

            }

        }, {sequelize, timestamps: true, tableName: "user", freezeTableName: true});

    }

    public static associate = (models: any) => {

        User.hasMany(models.AccessToken, { foreignKey: "userId", onDelete: "CASCADE" });
        User.hasMany(models.RefreshToken, { foreignKey: "userId", onDelete: "CASCADE" });

    }

}