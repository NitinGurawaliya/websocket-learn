import express from "express";
import cors from "cors"
import type { Response, Request } from "express";
import { fileURLToPath } from "node:url";
import { dirname,join } from "node:path";
import {Server} from "socket.io"
import { createServer } from "node:http";

const app = express();

app.use(express.json());
app.use(cors());
const server = createServer(app)
const io = new Server(server,{
    connectionStateRecovery:{}
})

const __dirname = dirname(fileURLToPath(import.meta.url));

app.get("/",(req:Request, res:Response)=>{
        res.sendFile(join(__dirname,'index.html'))
})

// more things


io.on("connection",(socket)=>{
    socket.on("chat message",(msg)=>{
        io.emit("chat message",msg)
        console.log(`message sent is ${msg} `)
    })

    socket.on("disconnect",()=>{
        console.log('user disconnected');
    })

    console.log("user connected")
})


server.listen(3000,()=>{
     console.log("server running on port 3000")
})
