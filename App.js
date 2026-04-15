import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import userRouter from './routes/users.route.js';
import postRouter from "./routes/post.route.js"

dotenv.config();


mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log('connected to mongoDB')
})
.catch((err)=>{
    console.log('error connecting to mongoDB', err)
})

const app = express();

app.use(express.json())
// app.use()


app.use("/api/v1/users", userRouter)
app.use("/api/v1/posts", postRouter)

const port = process.env.PORT || 4000;

app.listen(port, ()=>{
 console.log(`server running on http://localhost:${port} `);
});

export default app;
