import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Grid, Bookmark, SquarePlay, Contact2, Settings } from 'lucide-react';

function Profile() {
    const [profile, setProfile] = useState(null);
    const [followers, setFollowers] = useState([]);
    const [myPosts, setMyPosts] = useState([]); 
    const navigate = useNavigate();

    useEffect(() => {
        // 1. Fetch Profile
        axios.get('http://localhost:3000/profile')
            .then((res) => setProfile(res.data))
            .catch((err) => console.error(err));

        // 2. Fetch Followers
        axios.get('http://localhost:3000/followers')
            .then((res) => setFollowers(res.data))
            .catch((err) => console.error(err));

        // 3. Fetch Posts and filter for 'pixel_journey'
        axios.get('http://localhost:3000/posts')
            .then((res) => {
                const filtered = res.data.filter(post => post.user.username === "pixel_journey");
                setMyPosts(filtered);
            })
            .catch((err) => console.error(err));
    }, []);

    if (!profile) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-secondary" role="status"></div>
            </div>
        );
    }

    return (
        <div className='profile-container'>
            {/* Mobile Header (Hidden on Desktop via CSS) */}
            <div className='profile-nav-header d-flex align-items-center p-3 d-md-none'>
                <ArrowLeft size={24} cursor="pointer" onClick={() => navigate('/')} />
                <h5 className='ms-4 mb-0 fw-bold'>{profile.username}</h5>
            </div>

            {/* Profile Header */}
            <header className='profile-header row py-md-5 py-3'>
                <div className='col-4 d-flex justify-content-center'>
                    <div className='profile-pic-wrapper'>
                        <img className='profile-pic' src={profile.profile_picture} alt="profile" />
                    </div>
                </div>

                <section className='col-8 profile-info'>
                    <div className='username-row d-flex align-items-center gap-3 mb-4'>
                        <h2 className='fs-4 mb-0 fw-normal'>{profile.username}</h2>
                        <button className='edit-btn px-3 py-1 fw-semibold' onClick={() => navigate('/edit')}>
                            Edit Profile
                        </button>
                        <Settings size={20} cursor="pointer" className="d-none d-md-block" />
                    </div>

                    <div className='stats-row d-flex gap-4 mb-4 d-none d-md-flex'>
                        <span><strong>{myPosts.length}</strong> posts</span>
                        <span onClick={() => navigate('/followers')} style={{ cursor: 'pointer' }}>
                            <strong>{followers.length}</strong> followers
                        </span>
                        <span><strong>150</strong> following</span>
                    </div>

                    <div className='bio-row'>
                        <p className='fw-bold mb-0'>{profile.full_name}</p>
                        <p className='mb-0' style={{ whiteSpace: 'pre-wrap' }}>{profile.bio}</p>
                    </div>
                </section>
            </header>

            {/* Tab Navigation */}
            <div className='profile-tabs d-flex justify-content-center'>
                <div className='tab-item active'><Grid size={12} /> POSTS</div>
                <div className='tab-item'><SquarePlay size={12} /> REELS</div>
                <div className='tab-item'><Bookmark size={12} /> SAVED</div>
                <div className='tab-item'><Contact2 size={12} /> TAGGED</div>
            </div>

            {/* Photo Grid */}
            <div className='profile-posts-grid row g-1'>
                {myPosts.map((post) => (
                    <div key={post.id} className='col-4'>
                        <div className='post-square'>
                            <img src={post.media.url} alt="post" />
                            <div className='post-overlay'>
                                <div className='d-flex gap-3'>
                                    <span>❤️ {post.stats.likes}</span>
                                    <span>💬 {post.stats.comments_count}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Profile;