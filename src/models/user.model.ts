import { DataTypes, Sequelize, Model, Optional } from 'sequelize';
import { UserModel } from '../types/index.type';


interface UserModelCreation extends Optional<UserModel, "id" | "role"> {};


export class User extends Model<UserModel, UserModelCreation> implements UserModel {

    public id!: number;
    public username!: string;
    public password!: string;
    public role!: "user" | "admin";
    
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

            }

        }, {sequelize, timestamps: true, tableName: "user", freezeTableName: true});

    }

    public static associate = (models: any) => {

        User.hasMany(models.AccessToken, { foreignKey: "userId", onDelete: "CASCADE" });
        User.hasMany(models.RefreshToken, { foreignKey: "userId", onDelete: "CASCADE" });
        User.hasMany(models.MemberShip, { foreignKey: "ownerId", onDelete: "CASCADE", as: 'OwnedMemberships' });
        User.hasMany(models.MemberShip, { foreignKey: "memberId", onDelete: "CASCADE", as: 'MemberMemberships' });
        User.hasMany(models.Project, { foreignKey: "ownerId", onDelete: "CASCADE" });
        User.hasMany(models.Invite, { foreignKey: "senderId", onDelete: "CASCADE" });
        User.hasMany(models.Invite, { foreignKey: "receiverId", onDelete: "CASCADE" });

    }

}