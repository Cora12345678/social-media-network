const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');
const Post = require('../models/Post');
const Notification = require('../models/Notification');
const Comment = require('../models/Comment');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env') });

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB.');

    // Clear existing data for test users
    const testEmails = ['alex@example.com', 'sarah@example.com', 'mike@example.com', 'lisa@example.com', 'john@example.com'];
    const existingUsers = await User.find({ email: { $in: testEmails } });
    const existingUserIds = existingUsers.map(u => u._id);
    
    await Notification.deleteMany({ recipient: { $in: existingUserIds } });
    await Notification.deleteMany({ sender: { $in: existingUserIds } });
    await Comment.deleteMany({ user: { $in: existingUserIds } });
    await Post.deleteMany({ user: { $in: existingUserIds } });
    await User.deleteMany({ email: { $in: testEmails } });
    
    console.log('Cleaned up existing test data.');

    // Create 5 Users to make it look "populated"
    const users = await User.create([
      {
        name: 'Alex Rivera',
        email: 'alex@example.com',
        password: 'password123',
        bio: 'Tech enthusiast and coffee lover.',
        profilePicture: ''
      },
      {
        name: 'Sarah Chen',
        email: 'sarah@example.com',
        password: 'password123',
        bio: 'Exploring the world one pizza at a time.',
        profilePicture: ''
      },
      {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        password: 'password123',
        bio: 'Nature photographer and hiker.',
        profilePicture: ''
      },
      {
        name: 'Lisa Wong',
        email: 'lisa@example.com',
        password: 'password123',
        bio: 'Digital nomad and foodie.',
        profilePicture: ''
      },
      {
        name: 'John Smith',
        email: 'john@example.com',
        password: 'password123',
        bio: 'Just here for the vibes.',
        profilePicture: ''
      }
    ]);

    const [alex, sarah, mike, lisa, john] = users;

    // Establish friend relationships
    // Alex is friends with Sarah and Mike
    alex.friends.push(sarah._id, mike._id);
    sarah.friends.push(alex._id);
    mike.friends.push(alex._id);

    // Lisa and John have sent friend requests to Alex
    alex.friendRequests.push(lisa._id, john._id);

    await Promise.all([alex.save(), sarah.save(), mike.save()]);
    console.log('Friends and requests established.');

    // Create Posts
    const posts = await Post.create([
      {
        user: mike._id,
        content: "Just witnessed the most incredible sunset during my hike today! Nature never ceases to amaze me. 🌄",
        media: '/uploads/travel.png',
        isPublic: true
      },
      {
        user: sarah._id,
        content: "Found this amazing hidden gem in the city. Best pizza I've had in ages! 🍕✨ #foodie #pizzalover",
        media: '/uploads/food.png',
        isPublic: true
      },
      {
        user: alex._id,
        content: "Deep in the zone today! ☕💻 Setting up the new workstation. #workspace #productivity",
        media: '/uploads/tech.png',
        isPublic: true
      }
    ]);

    // Interactions
    // 1. Sarah liked Alex's post
    posts[2].likes.push(sarah._id);
    await posts[2].save();
    await Notification.create({
      recipient: alex._id,
      sender: sarah._id,
      type: 'like',
      post: posts[2]._id
    });

    // 2. Mike commented on Alex's post
    const comment = await Comment.create({
      user: mike._id,
      post: posts[2]._id,
      text: "Workspace looking sick! What's the monitor setup?"
    });
    posts[2].comments.push(comment._id);
    await posts[2].save();
    await Notification.create({
      recipient: alex._id,
      sender: mike._id,
      type: 'comment',
      post: posts[2]._id
    });

    // 3. Pending Friend Request Notifications for Alex
    await Notification.create({
      recipient: alex._id,
      sender: lisa._id,
      type: 'friend_request'
    });
    await Notification.create({
      recipient: alex._id,
      sender: john._id,
      type: 'friend_request'
    });

    console.log('Notifications and friends seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
