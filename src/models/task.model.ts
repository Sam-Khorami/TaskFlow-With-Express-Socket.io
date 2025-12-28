import { DataTypes, Model, Optional, Sequelize } from 'sequelize';
import { TaskModel, TaskStatusMap } from '../types/index.type';


interface TaskModelCreation extends Optional<TaskModel, "id" | "ownerId" | "projectId" | "status"> {};

export class Task extends Model<TaskModel, TaskModelCreation> {

    public static initialize = (sequelize: Sequelize) => {

        Task.init({

            id: {

                type: DataTypes.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true

            },

            name: {

                type: DataTypes.STRING,
                allowNull: false,
                unique: true

            },

            ownerId: {

                type: DataTypes.INTEGER,
                allowNull: false

            },

            projectId: {

                type: DataTypes.INTEGER,
                allowNull: false

            },

            status: {

                type: DataTypes.ENUM(...Object.values(TaskStatusMap)),
                allowNull: false,
                defaultValue: "todo"

            }

        }, {sequelize, timestamps: true, tableName: "task", freezeTableName: true});

    }


    public static associate = (models: any) => {

        Task.belongsTo(models.User, { foreignKey: "ownerId", onDelete: "CASCADE" });
        Task.belongsTo(models.Project, { foreignKey: "projectId", onDelete: "CASCADE" });

    }

}