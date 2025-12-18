import { DataTypes, Sequelize, Model, Optional } from 'sequelize';
import { AccessTokenModel } from '../types/index.type';


interface AccessTokenModelCreation extends Optional<AccessTokenModel, "id" | "userId" | "isRevoked"> {};


export class AccessToken extends Model<AccessTokenModel, AccessTokenModelCreation> implements AccessTokenModel {

    public id!: number;
    public token!: string;
    public userId!: number;
    public expiresAt!: Date;
    public isRevoked!: boolean;
    

    public static initialize = (sequelize: Sequelize) => {

        AccessToken.init({

            id: {

                type: DataTypes.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true

            },

            token: {

                type: DataTypes.STRING,
                allowNull: false
                
            },

            userId: {

                type: DataTypes.INTEGER,
                allowNull: false

            },

            expiresAt: {

                type: DataTypes.DATE,
                allowNull: false                

            },

            isRevoked: {

                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false

            }

        }, {sequelize, timestamps: true, tableName: "AccessToken", freezeTableName: true});

    }

    public static associate = (models: any) => {

        AccessToken.belongsTo(models.User, { foreignKey: "userId", onDelete: "CASCADE" });

    }

}