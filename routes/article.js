const express = require('express')
const router = express.Router()

const{createArticle,getArticles,getArticleById,updateArticle,deleteArticle}=require("../contoller/article");
const { auth,isAdmin } = require('../middleware/auth');
router.post("/articles",auth,createArticle);
router.get("/articles",getArticles);
router.get("/articles/:id",getArticleById);
router.put("/articles/:id",auth,updateArticle);
router.delete("/articles/:id",auth,deleteArticle);




module.exports=router 