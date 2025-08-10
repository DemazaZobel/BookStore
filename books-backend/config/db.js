// config/db.js
import { Sequelize } from "sequelize";

const sequelize = new Sequelize("BookStore", "postgres", "noah", {
  host: "localhost",
  dialect: "postgres",
  logging: false,
});

export default sequelize;
