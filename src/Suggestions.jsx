import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Suggestions() {
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    // Fetch Current User Profile
    axios.get('http://localhost:3000/profile')
      .then(res => setProfile(res.data))
      .catch(err => console.log(err));

    // Fetch Suggestions
    axios.get('http://localhost:3000/suggestions')
      .then(res => setSuggestions(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleFollow = (id, username) => {
    axios.post('http://localhost:3000/followers', { id, username })
      .then(() => {
        // Optimistic UI: Remove the user from suggestions immediately
        setSuggestions(suggestions.filter(user => user.id !== id));
      })
      .catch(err => console.log(err));
  };

  return (
    <div className='suggestions-sidebar py-4'>
      {/* Current User Row */}
      {profile ? (
        <div className='d-flex align-items-center justify-content-between mb-4'>
          <div className='d-flex align-items-center gap-3'>
            <img 
              className='rounded-circle' 
              src={profile.profile_picture} 
              alt="me" 
              style={{ width: '44px', height: '44px', objectFit: 'cover' }} 
            />
            <div>
              <h6 className='mb-0 fw-bold' style={{ fontSize: '14px' }}>{profile.username}</h6>
              <small className='text-muted'>{profile.full_name}</small>
            </div>
          </div>
          <small className='text-primary fw-bold cursor-pointer' style={{ fontSize: '12px' }}>Switch</small>
        </div>
      ) : (
        <div className="placeholder-glow mb-4">
            <span className="placeholder col-12 rounded" style={{height: '44px'}}></span>
        </div>
      )}

      {/* Suggested For You Header */}
      <div className='d-flex justify-content-between align-items-center mb-3'>
        <p className='text-muted fw-bold mb-0' style={{ fontSize: '14px' }}>Suggested for you</p>
        <small className='fw-bold cursor-pointer' style={{ fontSize: '12px' }}>See All</small>
      </div>

      {/* Suggestions List */}
      <div className='suggestion-list d-flex flex-column gap-3'>
        {suggestions.length > 0 ? (
          suggestions.map((user) => (
            <div className='d-flex align-items-center justify-content-between' key={user.id}>
              <div className='d-flex align-items-center gap-3'>
                <img 
                  className='rounded-circle' 
                  src={user.profile_picture} 
                  alt={user.username} 
                  style={{ width: '32px', height: '32px', objectFit: 'cover' }} 
                />
                <div>
                  <h6 className='mb-0 fw-bold' style={{ fontSize: '14px' }}>{user.username}</h6>
                  <small className='text-muted' style={{ fontSize: '12px' }}>Followed by friends</small>
                </div>
              </div>
              <small 
                className='text-primary fw-bold cursor-pointer' 
                style={{ fontSize: '12px' }}
                onClick={() => handleFollow(user.id, user.username)}
              >
                Follow
              </small>
            </div>
          ))
        ) : (
          <p className="text-muted small">No new suggestions.</p>
        )}
      </div>

      {/* Footer Info */}
      <div className='mt-4 text-muted' style={{ fontSize: '12px', opacity: 0.6 }}>
        <p className="mb-0">About · Help · Press · API · Jobs · Privacy · Terms</p>
        <p className="mt-2">© 2024 INSTAGRAM FROM META</p>
      </div>
    </div>
  );
}

export default Suggestions;