import { Model, DataTypes, Optional, Sequelize } from 'sequelize';
import { MemberShipModel } from '../types/index.type';

interface MemberShipModelCreation extends Optional <MemberShipModel, "id" | "memberId" | "memberRole" | "ownerId" | "projectId"> {};

export class MemberShip extends Model<MemberShipModel, MemberShipModelCreation> implements MemberShipModel {

    public id!: number;
    public projectId!: number;
    public projectName!: string;
    public ownerId!: number;
    public ownerName!: string;
    public memberId!: number;
    public memberName!: string;
    public memberRole!: 'owner' | 'member';


    public static initialize = (sequelize: Sequelize) => {

        MemberShip.init({

            id: {

                type: DataTypes.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true

            },

            projectId: {

                type: DataTypes.INTEGER,
                allowNull: false

            },

            projectName: {

                type: DataTypes.STRING,
                allowNull: false

            },

            ownerId: {

                type: DataTypes.INTEGER,
                allowNull: false

            },

            ownerName: {

                type: DataTypes.STRING,
                allowNull: false

            },

            memberId: {

                type: DataTypes.INTEGER,
                allowNull: false

            },

            memberName: {

                type: DataTypes.STRING,
                allowNull: false

            },

            memberRole: {

                type: DataTypes.STRING,
                allowNull: false

            }

        }, { sequelize, timestamps: true, tableName: "memberShip", freezeTableName: true });

    }


    public static associate = (models: any) => {

        MemberShip.belongsTo(models.User, { foreignKey: "ownerId", onDelete: "CASCADE", as: 'OwnedMemberships' });
        MemberShip.belongsTo(models.User, { foreignKey: "memberId", onDelete: "CASCADE", as: 'MemberMemberships' });
        MemberShip.belongsTo(models.Project, { foreignKey: "projectId", onDelete: "CASCADE" });

    }

}