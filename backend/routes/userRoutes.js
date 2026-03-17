const express = require('express');
const router = express.Router();
const {
  getUserProfile,
  updateUserProfile,
  getUserById,
  sendFriendRequest,
  acceptFriendRequest
} = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, upload.single('profilePicture'), updateUserProfile);

router.route('/:id').get(protect, getUserById);

router.post('/:id/friend-request', protect, sendFriendRequest);
router.post('/:id/accept-request', protect, acceptFriendRequest);

module.exports = router;
