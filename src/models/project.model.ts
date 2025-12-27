import { Model, DataTypes, Optional, Sequelize } from 'sequelize';
import { ProjectModel } from '../types/index.type';


interface ProjectModelCreation extends Optional <ProjectModel, "id"> {};


export class Project extends Model<ProjectModel, ProjectModelCreation> implements ProjectModel {

    public id!: number;
    public ownerId!: number;
    public name!: string;
    public description!: string;

    public static initialize = (sequelize: Sequelize) => {

        Project.init({

            id: {

                type: DataTypes.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true

            },

            ownerId: {

                type: DataTypes.INTEGER,
                allowNull: false

            },

            name: {

                type: DataTypes.STRING,
                allowNull: false,
                unique: true

            },

            description: {

                type: DataTypes.TEXT,
                allowNull: false

            }

        }, {sequelize, tableName: "project", freezeTableName: true, timestamps: true});

    }

    public static associate = (models: any) => {

        Project.belongsTo(models.User, { foreignKey: "ownerId", onDelete: "CASCADE" });
        Project.hasMany(models.MemberShip, { foreignKey: "projectId", onDelete: "CASCADE" });
        Project.hasMany(models.Invite, { foreignKey: "projectId", onDelete: "CASCADE" });

    }

}