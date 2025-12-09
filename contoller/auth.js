const User=require('../model/User');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken')

exports.signUp=async(req,res)=>{
    try {
        const {firstName,lastName,email,password,role}=req.body;
        if(!firstName || !lastName || !email|| !password){
            return res.status(500).json({
                success:false,
                message:"fill all details",
            })
        }
        

        const existUser=await User.findOne({email});
        if(existUser){
            return res.status(400).json({
                success:false,
                message:"User is already present"
            })
        }

       
        const hassPassword= await bcrypt.hash(password,10);

        const user=await User.create({
            firstName,lastName,email,role,
            password:hassPassword,
        })

        res.status(200).json({
            success:true,
            message:"user is successfully resgister",
            data:user
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:"user is not register please try agian",
            error:error.message
        })
    }

}

exports.login=async(req,res)=>{
    try {
        const{email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"fill all credantials"
            })
        }
        const user =await User.findOne({email:email});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User not exist"
            })
        }

        const isPasswordCorrect = bcrypt.compare(password, user.password);

        if (isPasswordCorrect){
            const payload={
                email:user.email,
                id:user._id,
                role:user.role
            }
            console.log("check",password);
           const token=jwt.sign(payload,process.env.JWT_SECRET,{
            expiresIn:"24h"
           })
           user.token=token;

           res.setHeader("token" , token);
           user.password=undefined;

            res.status(200).json({
            success:true,
            data:user,
            token:token,
            message:"logged in"
           })
        }else{
            res.status(401).json({
                success:false,
                message:"Incorrect password"
            })
        }
        
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:"login failed",
            error:error.message
        })
    }
}
exports.getAllUsers=async(req,res)=>{
    try {
        const users = await User.find();

        return res.status(200).json({
            success: true,
            data: users,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch users",
        });
    }
}
