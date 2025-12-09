const express=require("express")
const app=express();


require("dotenv").config();
const userRoute=require("./routes/user")
const articleRoute=require("./routes/article")
const database=require("./config/database")
const cors=require("cors")


const PORT=process.env.PORT || 4000

database.connect();

app.use(express.json());
app.use(cors({
    origin:"http://localhost:3000",credentials:true,exposedHeaders: ["token"]
}))
app.use("/auth",userRoute)
app.use("/auth",articleRoute)

app.get("/hello",(req,res)=>{
    return res.status(200).json({
        success:true,
        message:"your server is running"
    });
});

app.listen(PORT,()=>{
    console.log(`app is running at ${PORT}`);
})
