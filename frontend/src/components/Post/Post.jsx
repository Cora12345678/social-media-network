import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Heart, MessageCircle, Share2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const Post = ({ post }) => {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(post.likes.includes(user?._id));
  const [comments, setComments] = useState(post.comments || []);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const handleLike = async () => {
    try {
      const { data } = await axios.put(`http://localhost:5000/api/posts/${post._id}/like`);
      setLikes(data.likes);
      setIsLiked(data.isLiked);
    } catch (error) {
      console.error('Like failed', error);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const { data } = await axios.post(`http://localhost:5000/api/posts/${post._id}/comments`, { text: commentText });
      setComments([...comments, data]);
      setCommentText('');
    } catch (error) {
      console.error('Comment failed', error);
    }
  };

  return (
    <div className="card mb-6">
      {/* Post Header */}
        <div className="flex items-center gap-3 mb-4">
        {post.user.profilePicture ? (
          <img src={`http://localhost:5000${post.user.profilePicture}`} alt="" className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-100" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center font-bold text-brand shrink-0">
            {post.user.name?.charAt(0)}
          </div>
        )}
        <div>
          <h4 className="font-bold text-slate-900">{post.user.name}</h4>
          <span className="text-xs text-slate-500 font-medium">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </span>
        </div>
      </div>

      {/* Post Content */}
      <p className="text-slate-800 mb-6 whitespace-pre-wrap leading-relaxed">{post.content}</p>
      
      {post.media && (
        <div className="mb-6 rounded-2xl overflow-hidden border border-purple-100 shadow-inner">
          {post.media.endsWith('.mp4') ? (
            <video src={`http://localhost:5000${post.media}`} controls className="w-full max-h-[500px] object-contain bg-slate-50" />
          ) : (
            <img src={`http://localhost:5000${post.media}`} alt="Post media" className="w-full max-h-[500px] object-contain bg-slate-50" />
          )}
        </div>
      )}

      {/* Post Actions */}
      <div className="flex items-center gap-6 border-t border-purple-100/50 pt-4 mt-4 text-slate-500 font-semibold">
        <button 
          onClick={handleLike} 
          className={`flex items-center gap-2 transition-all hover:text-brand active:scale-90 ${isLiked ? 'text-brand' : ''}`}
        >
          <Heart size={20} className={isLiked ? 'fill-current' : ''} />
          <span>{likes.length}</span>
        </button>
        <button 
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-2 transition-all hover:text-brand active:scale-90"
        >
          <MessageCircle size={20} />
          <span>{comments.length}</span>
        </button>
        <button className="flex items-center gap-2 transition-all hover:text-brand active:scale-90 ml-auto">
          <Share2 size={20} />
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-6 pt-6 border-t border-purple-100">
          {comments.map((c, idx) => (
            <div key={idx} className="flex gap-3 mb-4 last:mb-0">
              <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-xs font-bold text-brand shrink-0">
                {c.user?.name?.charAt(0)}
              </div>
              <div className="bg-purple-50/50 p-4 rounded-2xl flex-1">
                <span className="font-bold text-xs block text-slate-900 mb-1">{c.user?.name}</span>
                <p className="text-sm text-slate-700 leading-snug">{c.text}</p>
              </div>
            </div>
          ))}

          <form onSubmit={handleCommentSubmit} className="flex gap-2 mt-6">
            <input
              type="text"
              placeholder="Add a comment..."
              className="input-field py-2 text-sm"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit" className="bg-brand text-white font-bold text-sm px-4 rounded-xl hover:bg-brand-dark transition-all active:scale-90 shadow-sm shadow-brand/20">
              Post
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Post;
