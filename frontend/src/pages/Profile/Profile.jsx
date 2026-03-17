import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import Post from '../../components/Post/Post';
import { UserPlus, Check } from 'lucide-react';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const profileId = id || currentUser._id;
  
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [friendStatus, setFriendStatus] = useState('none'); // none, pending, friends

  useEffect(() => {
    fetchProfile();
  }, [profileId]);

  const fetchProfile = async () => {
    try {
      const endpoint = profileId === currentUser._id 
        ? 'http://localhost:5000/api/users/profile' 
        : `http://localhost:5000/api/users/${profileId}`;
        
      const { data } = await axios.get(endpoint);
      setProfileData(data);
      
      if (profileId !== currentUser._id) {
        if (data.friends.some(f => f._id === currentUser._id || f === currentUser._id)) {
          setFriendStatus('friends');
        } else if (data.friendRequests?.includes(currentUser._id)) {
          setFriendStatus('pending');
        } else {
          setFriendStatus('none');
        }
      }
    } catch (error) {
      console.error('Error fetching profile', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFriendRequest = async () => {
    try {
      await axios.post(`http://localhost:5000/api/users/${profileId}/friend-request`);
      setFriendStatus('pending');
    } catch (error) {
      console.error('Friend request failed', error);
    }
  };

  if (loading) return <div className="text-center py-10 text-slate-400">Loading Profile...</div>;
  if (!profileData) return <div className="text-center py-10 text-red-400">Profile Not Found</div>;

  const isOwnProfile = profileId === currentUser._id;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Profile Header */}
      <div className="card mb-6">
        <div className="h-48 bg-surface-light rounded-xl mb-4 relative overflow-hidden">
          {/* Cover Photo Placeholder */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark to-surface-dark opacity-50"></div>
        </div>
        
        <div className="flex justify-between items-end -mt-16 px-6 relative z-10 mb-4">
          {profileData.profilePicture ? (
            <img 
              src={`http://localhost:5000${profileData.profilePicture}`} 
              alt="Profile" 
              className="w-32 h-32 rounded-full border-4 border-surface object-cover bg-surface"
            />
          ) : (
            <div className="w-32 h-32 rounded-full border-4 border-surface bg-brand flex items-center justify-center text-4xl font-bold text-white">
              {profileData.name?.charAt(0)}
            </div>
          )}
          
          {!isOwnProfile && (
            <div>
              {friendStatus === 'friends' ? (
                <button className="btn-primary bg-surface-light hover:bg-surface flex items-center gap-2">
                  <Check size={18} /> Friends
                </button>
              ) : friendStatus === 'pending' ? (
                <button className="btn-primary bg-surface-light hover:bg-surface cursor-not-allowed hidden items-center gap-2" disabled>
                  Request Sent
                </button>
              ) : (
                <button onClick={handleFriendRequest} className="btn-primary flex items-center gap-2">
                  <UserPlus size={18} /> Add Friend
                </button>
              )}
            </div>
          )}
          
          {isOwnProfile && (
            <button className="btn-primary bg-surface-light hover:bg-surface text-slate-200">
              Edit Profile
            </button>
          )}
        </div>
        
        <div className="px-6 pb-4">
          <h1 className="text-2xl font-bold text-white">{profileData.name}</h1>
          <p className="text-slate-400 mt-1">{profileData.bio || 'No bio yet.'}</p>
          
          <div className="flex gap-4 mt-4 text-sm text-slate-300">
            <span><strong className="text-white">{profileData.friends?.length || 0}</strong> Friends</span>
          </div>
        </div>
      </div>
      
      {/* Spacer for actual posts if fetched */}
      <h3 className="text-lg font-semibold text-white mb-4 pl-2">Timeline</h3>
      <div className="text-center text-slate-400 py-10 card">
        Posts are theoretically fetched here using the existing Post component.
      </div>
    </div>
  );
};

export default Profile;
