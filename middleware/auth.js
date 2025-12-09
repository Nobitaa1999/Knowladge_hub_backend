const jwt = require('jsonwebtoken')
require("dotenv").config();
const User = require("../model/User")

exports.auth = async (req, res, next) => {
    try {
        console.log(req.header.token);
        const token = req.header("token");

       
        if (!token) {
            return res.status(400).json({
                success: false,
                message: "token is missing...."
            })
        }
        try {
            const decode = await jwt.verify(token, process.env.JWT_SECRET);
            console.log(decode);
            req.user = decode
        } catch (error) {
            console.log("token is invalid", error);
            return res.status(500).json({
                success: false,
                message: "token is invalid"
            })
        }
        next();
    } catch (error) {
        console.log("error occuring in middleware", error, error.message);
        res.status(500).json({
            success: false,
            message: "somthing wrong while validting token"
        })
    }
}

exports.isUser = async (req, res, next) => {
    try {
        if (req.user.role !== 'User') {
            return res.status(400).json({
                success: false,
                message: 'this is protected route for user'
            })
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role not verified try again"
        })
    }
}



exports.isAdmin = async (req, res, next) => {
    try {
        if (req.user.role !== 'Admin') {
            return res.status(400).json({
                success: false,
                message: 'this is protected route for Admin'
            })
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role not verified try again"
        })
    }
}