const express = require('express')
const router = express.Router()

const{signUp,login,getAllUsers}=require("../contoller/auth");
const { auth,isAdmin } = require('../middleware/auth');
router.post("/login",login);
router.post("/register",signUp);
router.get("/all-users",getAllUsers)



module.exports=router 