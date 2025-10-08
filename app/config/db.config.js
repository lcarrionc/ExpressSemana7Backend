export default {
    HOST: "caboose.proxy.rlwy.net",
    USER: "root",
    PASSWORD: "IKcYulkcIBqJHuYbsvlLUycrxGbFmsBL",
    DB: "railway",
    PORT: 56287,
    dialect: "mysql",
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
};