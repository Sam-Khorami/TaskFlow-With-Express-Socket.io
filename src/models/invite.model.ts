import { Model, Sequelize, Optional, DataTypes } from 'sequelize';
import { InviteModel, InviteStatusMap } from '../types/index.type';


interface InviteModelCreation extends Optional <InviteModel, "id" | "projectId" | "senderId" | "receiverId"> {};

export class Invite extends Model<InviteModel, InviteModelCreation> {

    // public id!: number;
    // public projectId!: number;
    // public senderId!: number;
    // public receiverId!: number;
    // public status!: InviteStatus;

    public static initialize = (sequelize: Sequelize) => {

        Invite.init({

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

            senderId: {

                type: DataTypes.INTEGER,
                allowNull: false

            },

            receiverId: {

                type: DataTypes.INTEGER,
                allowNull: false

            },

            status: {

                type: DataTypes.ENUM(...Object.values(InviteStatusMap)),
                allowNull: false,
                defaultValue:  InviteStatusMap.pending

            }

        }, { sequelize, timestamps: true, tableName: "invite", freezeTableName: true });


        

    }


    public static associate = (models: any) => {

        Invite.belongsTo(models.Project, { foreignKey: "projectId", onDelete: "CASCADE" });
        Invite.belongsTo(models.User, { foreignKey: "senderId", onDelete: "CASCADE" });
        Invite.belongsTo(models.User, { foreignKey: "receiverId", onDelete: "CASCADE" });

    }

}