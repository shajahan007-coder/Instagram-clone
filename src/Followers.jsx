import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from "lucide-react";

function Followers() {
  const [followers, setFollowers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3000/followers')
      .then((response) => {
        setFollowers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const handleRemove = (id) => {
    // Note: In a real app, 'Remove' usually just removes them from your followers list
    axios.delete(`http://localhost:3000/followers/${id}`)
      .then(() => {
        setFollowers(followers.filter(f => f.id !== id));
      })
      .catch(err => console.log(err));
  };

  return (
    <div className='followers-page bg-white min-vh-100'>
      {/* Sticky Header */}
      <div className='followers-header d-flex align-items-center justify-content-between px-3 py-2 border-bottom sticky-top bg-white'>
        <ArrowLeft 
          size={24} 
          className="cursor-pointer" 
          onClick={() => navigate(-1)} 
        />
        <h6 className='mb-0 fw-bold'>Followers</h6>
        <div style={{ width: 24 }}></div> 
      </div>

      <div className='followers-list-container py-2'>
        {loading ? (
          <div className="text-center mt-5"><div className="spinner-border spinner-border-sm text-muted"></div></div>
        ) : followers.length > 0 ? (
          followers.map((follower) => (
            <div key={follower.id} className='follower-item-row d-flex align-items-center justify-content-between px-3 py-2'>
              <div className='d-flex align-items-center gap-3'>
                <img 
                  src={follower.profile_picture || `https://api.dicebear.com/7.x/initials/svg?seed=${follower.username}`} 
                  alt="" 
                  className="rounded-circle border"
                  style={{ width: '44px', height: '44px', objectFit: 'cover' }}
                />
                <div>
                  <p className='mb-0 fw-bold small'>{follower.username}</p>
                  <p className='mb-0 text-muted extra-small'>Followed by friends</p>
                </div>
              </div>
              <button 
                className='remove-btn-gray' 
                onClick={() => handleRemove(follower.id)}
              >
                Remove
              </button>
            </div>
          ))
        ) : (
          <p className="text-center mt-5 text-muted">No followers yet.</p>
        )}
      </div>
    </div>
  );
}

export default Followers;