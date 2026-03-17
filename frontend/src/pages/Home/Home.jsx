import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CreatePost from '../../components/Post/CreatePost';
import Post from '../../components/Post/Post';
import { useSocket } from '../../context/SocketContext';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const socket = useSocket();

  useEffect(() => {
    fetchPosts();
    
    // Real-time setup
    if (socket) {
      // In a real app we'd listen for 'new_post' and update the state
      // socket.on('new_post', (post) => setPosts(prev => [post, ...prev]));
    }
  }, [socket]);

  const fetchPosts = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/posts/feed');
      setPosts(data);
    } catch (error) {
      console.error('Error fetching posts', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <CreatePost onPostCreated={handlePostCreated} />
      
      {loading ? (
        <div className="text-center text-slate-400 py-10">Loading feed...</div>
      ) : posts.length === 0 ? (
        <div className="text-center text-slate-400 py-10 card">
          No posts yet. Tell your friends to join!
        </div>
      ) : (
        posts.map((post) => (
          <Post key={post._id} post={post} />
        ))
      )}
    </div>
  );
};

export default Home;
