const User = require('../models/User');
const Notification = require('../models/Notification');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).populate('friends', 'name profilePicture').populate('friendRequests', 'name profilePicture');

  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      bio: user.bio,
      profilePicture: user.profilePicture,
      friends: user.friends,
      friendRequests: user.friendRequests
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.bio = req.body.bio || user.bio;
    
    if (req.file) {
      user.profilePicture = `/uploads/${req.file.filename}`;
    }

    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      bio: updatedUser.bio,
      profilePicture: updatedUser.profilePicture,
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private
const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id)
    .populate('friends', 'name profilePicture')
    .select('-password');
  
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Send Friend Request
// @route   POST /api/users/:id/friend-request
// @access  Private
const sendFriendRequest = async (req, res) => {
  try {
    const targetUser = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user._id);

    if (!targetUser) return res.status(404).json({ message: 'User not found' });
    if (targetUser.id === currentUser.id) return res.status(400).json({ message: 'Cannot add yourself' });

    if (targetUser.friendRequests.includes(currentUser._id) || targetUser.friends.includes(currentUser._id)) {
      return res.status(400).json({ message: 'Request already sent or user is already a friend' });
    }

    targetUser.friendRequests.push(currentUser._id);
    await targetUser.save();

    // Create a notification
    await Notification.create({
      recipient: targetUser._id,
      sender: currentUser._id,
      type: 'friend_request'
    });

    // NOTE: Socket.io real-time event should be emitted here (handled in server main scope or passed via req)

    res.json({ message: 'Friend request sent' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Accept Friend Request
// @route   POST /api/users/:id/accept-request
// @access  Private
const acceptFriendRequest = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUser = await User.findById(req.user._id);
    const targetUser = await User.findById(targetUserId);

    if (!currentUser.friendRequests.includes(targetUserId)) {
      return res.status(400).json({ message: 'No friend request from this user' });
    }

    // Move from requests to friends
    currentUser.friendRequests = currentUser.friendRequests.filter(id => id.toString() !== targetUserId);
    currentUser.friends.push(targetUserId);
    await currentUser.save();

    targetUser.friends.push(currentUser._id);
    await targetUser.save();

    // Create a notification
    await Notification.create({
      recipient: targetUser._id,
      sender: currentUser._id,
      type: 'friend_accept'
    });

    res.json({ message: 'Friend request accepted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile,
  getUserById,
  sendFriendRequest,
  acceptFriendRequest
};
