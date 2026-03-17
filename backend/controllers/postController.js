const Post = require('../models/Post');
const Comment = require('../models/Comment');
const User = require('../models/User');
const Notification = require('../models/Notification');

// @desc    Create a Post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
  try {
    const { content, isPublic } = req.body;
    let media = '';

    if (req.file) {
      media = `/uploads/${req.file.filename}`;
    }

    const post = await Post.create({
      user: req.user._id,
      content,
      media,
      isPublic: isPublic === undefined ? true : isPublic
    });

    const populatedPost = await Post.findById(post._id).populate('user', 'name profilePicture');
    res.status(201).json(populatedPost);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get Feed Posts
// @route   GET /api/posts/feed
// @access  Private
const getFeedPosts = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const friendsIds = user.friends;

    // Get posts that are public OR by friends OR by the user themselves
    const posts = await Post.find({
      $or: [
        { isPublic: true },
        { user: { $in: friendsIds } },
        { user: req.user._id }
      ]
    })
      .sort({ createdAt: -1 })
      .populate('user', 'name profilePicture')
      .populate({
        path: 'comments',
        populate: { path: 'user', select: 'name profilePicture' }
      });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Like / Unlike Post
// @route   PUT /api/posts/:id/like
// @access  Private
const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const isLiked = post.likes.includes(req.user._id);

    if (isLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== req.user._id.toString());
    } else {
      post.likes.push(req.user._id);

      if (post.user.toString() !== req.user._id.toString()) {
        await Notification.create({
          recipient: post.user,
          sender: req.user._id,
          type: 'like',
          post: post._id
        });
      }
    }

    await post.save();
    res.json({ likes: post.likes, isLiked: !isLiked });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add Comment
// @route   POST /api/posts/:id/comments
// @access  Private
const addComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comment = await Comment.create({
      user: req.user._id,
      post: post._id,
      text: req.body.text
    });

    post.comments.push(comment._id);
    await post.save();

    if (post.user.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: post.user,
        sender: req.user._id,
        type: 'comment',
        post: post._id
      });
    }

    const populatedComment = await Comment.findById(comment._id).populate('user', 'name profilePicture');
    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createPost,
  getFeedPosts,
  likePost,
  addComment
};
