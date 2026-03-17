const express = require('express');
const router = express.Router();
const {
  createPost,
  getFeedPosts,
  likePost,
  addComment
} = require('../controllers/postController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.route('/')
  .post(protect, upload.single('media'), createPost);

router.get('/feed', protect, getFeedPosts);

router.put('/:id/like', protect, likePost);
router.post('/:id/comments', protect, addComment);

module.exports = router;
