import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { X, Check } from 'lucide-react';

function Edit() {
  const [profile, setProfile] = useState({ 
    username: '', 
    full_name: '', 
    profile_picture: '', 
    bio: '' 
  });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3000/profile')
      .then(res => setProfile(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    // Put handles updating the existing profile object in db.json
    axios.put('http://localhost:3000/profile', profile)
      .then(() => {
        navigate('/profile'); 
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="edit-profile-container bg-white min-vh-100">
      {/* Fixed Top Header */}
      <div className="edit-header d-flex justify-content-between align-items-center px-3 py-2 border-bottom sticky-top bg-white">
        <X onClick={() => navigate(-1)} className="cursor-pointer" size={28} />
        <h6 className="mb-0 fw-bold">Edit profile</h6>
        <Check onClick={handleSave} className="cursor-pointer text-primary" size={28} />
      </div>

      <div className="edit-content p-4 mx-auto" style={{ maxWidth: '600px' }}>
        {/* Photo Section */}
        <div className="text-center mb-4">
          <img 
            src={profile.profile_picture} 
            alt="profile" 
            className="rounded-circle border" 
            width="80" height="80"
            style={{ objectFit: 'cover' }}
          />
          <p className="text-primary fw-bold mt-2 cursor-pointer small mb-0">Change profile photo</p>
        </div>

        {/* Form Fields */}
        <div className="edit-form d-flex flex-column gap-4">
          <div className="custom-input-group">
            <label className="text-muted small">Name</label>
            <input 
              type="text" 
              name="full_name" 
              className="w-100 border-0 border-bottom py-1" 
              value={profile.full_name} 
              onChange={handleChange} 
            />
          </div>

          <div className="custom-input-group">
            <label className="text-muted small">Username</label>
            <input 
              type="text" 
              name="username" 
              className="w-100 border-0 border-bottom py-1" 
              value={profile.username} 
              onChange={handleChange} 
            />
          </div>

          <div className="custom-input-group">
            <label className="text-muted small">Profile Picture URL</label>
            <input 
              type="text" 
              name="profile_picture" 
              className="w-100 border-0 border-bottom py-1" 
              value={profile.profile_picture} 
              onChange={handleChange} 
            />
          </div>
          
          <div className="custom-input-group">
            <label className="text-muted small">Bio</label>
            <textarea 
              name="bio" 
              className="w-100 border-0 border-bottom py-1" 
              value={profile.bio} 
              onChange={handleChange} 
              rows="2" 
              style={{ resize: 'none' }}
            />
          </div>
        </div>

        <div className="mt-5">
           <p className="text-primary small cursor-pointer mb-0">Switch to professional account</p>
           <hr className="my-3" />
           <p className="text-primary small cursor-pointer mb-0">Personal information settings</p>
        </div>
      </div>
    </div>
  );
}

export default Edit;