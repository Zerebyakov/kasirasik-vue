import { Sequelize } from "sequelize";

// const db = new Sequelize(
//     process.env.DB_NAME,
//     process.env.DB_USER,
//     process.env.DB_PASS, {
//         host: process.env.DB_HOST,
//         dialect: process.env.DB_TYPE
//     }

// )

const db = new Sequelize({
    dialect: "sqlite",
    storage: "./database.sqlite",
    logging: false
})

// Export instance dengan nama 'sequelize'
export { db };
export default db;