const Article=require('../model/Article');

exports.createArticle = async (req, res) => {
    try {
        const { title, content, tags, summary } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required",
            });
        }

        const createdBy = req.user.id;

        const article = Article.create({
            title,
            content,
            tags: tags || [],
            summary,
            createdBy,
        });


        res.status(201).json({
            success: true,
            message: "Article created successfully",
            data: article,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to create article",
            error: error.message,
        });
    }
};


// exports.getArticles = async (req, res) => {
//     try {
//       const articles = await Article.find()
//         .populate("createdBy", "firstName lastName email");
  
//       return res.status(200).json({
//         success: true,
//         data: articles,
//       });
  
//     } catch (error) {
//       console.error(error);
  
//       return res.status(500).json({
//         success: false,
//         message: "Failed to fetch articles",
//       });
//     }
//   };

  exports.getArticles = async (req, res) => {
    try {
      const { search } = req.query;
  
      const filter = search
        ? { title: { $regex: search, $options: "i" } } 
        : {};
  
      const articles = await Article.find(filter)
        .populate("createdBy", "firstName lastName email role"); 
  
      return res.status(200).json({
        success: true,
        data: articles,
      });
  
    } catch (error) {
      console.error(error);
  
      return res.status(500).json({
        success: false,
        message: "Failed to fetch articles",
      });
    }
  };
  
  
  exports.getArticleById = async (req, res) => {
    try {
      const articleId = req.params.id;
  
      const article = await Article.findById(articleId)
        .populate("createdBy", "firstName lastName email role");
  
      if (!article) {
        return res.status(404).json({
          success: false,
          message: "Article not found",
        });
      }
  
      return res.status(200).json({
        success: true,
        data: article,
      });
  
    } catch (error) {
      console.error(error);
  
      return res.status(500).json({
        success: false,
        message: "Failed to fetch article",
      });
    }
  };



  exports.updateArticle = async (req, res) => {
    try {
      console.log("0");
        console.log(req.params);
      const articleId = req.params.id;
      const userId = req.user.id;
      const userRole = req.user.role;
      
      const article = await Article.findById(articleId);

      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }

      if (userRole !== "Admin" && article.createdBy.toString() !== userId) {
        return res.status(403).json({
          message: "You are not allowed to edit this article",
        });
      }

      article.title = req.body.title || article.title;
      article.description = req.body.description || article.description;
      article.content = req.body.content || article.content;

      const updatedArticle = await article.save();

      return res.status(200).json({
        message: "Article updated successfully",
        article: updatedArticle,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Server error",
        error: error.message,
      });
    }
};
  exports.deleteArticle = async (req, res) => {
    try {
        console.log(req.params.id);
      const articleId = req.params.id;
      const userRole = req.user.role;
      const article = await Article.findById(articleId);

      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }

      if (userRole !== "Admin" ) {
        return res.status(403).json({
          message: "You are not allowed to delete this article",
        });
      }

      const deletedArticle = await Article.findByIdAndDelete(articleId);

      return res.status(200).json({
        message: "Article updated successfully",
        article: deletedArticle,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Server error",
        error: error.message,
      });
    }
};
