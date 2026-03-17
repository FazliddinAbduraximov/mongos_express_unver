import express from 'express';
import { ConnectDb } from './db/index.js';
import { config } from 'dotenv';
import unversitetRoter from './routes/unversitet.route.js'
import facultyRoute from './routes/faculty.route.js';
import directionRoute from './routes/direction.route.js';
import groupRouter from './routes/group.route.js'
import studentRouter from './routes/student.route.js'
config();

const app=express();
app.use(express.json());

await ConnectDb();

app.use('/unversitet',unversitetRoter);
app.use('/faculty',facultyRoute)
app.use('/direction',directionRoute)
app.use('/group',groupRouter)
app.use('/student', studentRouter)

app.use((req,res)=>{
    return res.status(400).json({
        statusCode:400,
        message:'Invalid request'
    })
})




const PORT=Number(process.env.PORT) || 3001;
app.listen(PORT, ()=>console.log('Server run in port... ',PORT));