import express from 'express';
import userRouter from './routes/user.routes.ts';
import roomRouter from "./routes/room.routes.ts"
import roomParticipants from "./routes/roomParticiplants.routes.ts"
import "dotenv/config"
import { drizzle } from 'drizzle-orm/node-postgres';
import { swaggerUi, swaggerSpec } from './swagger.ts';
import cors from "cors"
import { WebSockerInit } from './socket/websocket.ts';
import { createServer } from 'http';

export const db = drizzle(process.env.DB_URL!)

const app = express();
const server = createServer(app);

console.log(process.env.PORT);

const port = Number(process.env.PORT) || 3000;
WebSockerInit(server)

app.use(express.json())
app.use(cors())

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.use('/users', userRouter)
app.use('/rooms', roomRouter)
app.use('/roomparticipant', roomParticipants)

app.get("/", (req, res) => {
    res.send("Hello world")
    
})


server.listen(port, '0.0.0.0', () => {
    console.log(`Server start http://localhost:${port}`);
});