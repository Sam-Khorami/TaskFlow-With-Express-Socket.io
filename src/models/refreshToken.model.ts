import { DataTypes, Sequelize, Model, Optional } from 'sequelize';
import { RefreshTokenModel } from '../types/index.type';


interface RefreshTokenModelCreation extends Optional<RefreshTokenModel, "id" | "userId" | "isRevoked"> {};


export class RefreshToken extends Model<RefreshTokenModel, RefreshTokenModelCreation> implements RefreshTokenModel {

    public id!: number;
    public token!: string;
    public userId!: number;
    public expiresAt!: Date;
    public isRevoked!: boolean;
    

    public static initialize = (sequelize: Sequelize) => {

        RefreshToken.init({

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

        }, {sequelize, timestamps: true, tableName: "RefreshToken", freezeTableName: true});

    }

    public static associate = (models: any) => {

        RefreshToken.belongsTo(models.User, { foreignKey: "userId", onDelete: "CASCADE" });

    }

}