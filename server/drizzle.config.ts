import "dotenv/config"
import { defineConfig } from "drizzle-kit"
import process from "node:process"


export default defineConfig({
    out: "../migrations",
    schema: "./src/models",
    dialect: "postgresql",
    dbCredentials: {
        url: process.env.DB_URL!
    }
})