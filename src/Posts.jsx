import React, { useEffect, useState } from 'react';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState({}); // Track likes by ID

  useEffect(() => {
    fetch('http://localhost:3000/posts')
      .then((data) => data.json())
      .then((data) => setPosts(data))
      .catch((err) => console.log(err));
  }, []);

  const handleLike = (id) => {
    setLikedPosts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="posts-container">
      {posts.length > 0 ? (
        posts.map((post) => (
          <div className="post-card mb-4" key={post.id}>
            {/* Header: User Info */}
            <div className="post-header d-flex align-items-center p-2">
              <img 
                className="rounded-circle me-2" 
                src={post.user.profile_picture} 
                alt="user" 
                style={{ width: '32px', height: '32px', objectFit: 'cover' }}
              />
              <h6 className="mb-0 fw-bold" style={{ fontSize: '14px' }}>{post.user.username}</h6>
              <i className="bi bi-three-dots ms-auto"></i>
            </div>

            {/* Post Image */}
            <div className="post-image-container">
               <img className="img-fluid w-100" src={post.media.url} alt="post content" />
            </div>

            {/* Action Bar: Icons */}
            <div className="post-actions p-3 pb-0 d-flex gap-3 fs-4">
              <i 
                className={`bi ${likedPosts[post.id] ? 'bi-heart-fill text-danger' : 'bi-heart'} cursor-pointer`}
                onClick={() => handleLike(post.id)}
              ></i>
              <i className="bi bi-chat cursor-pointer"></i>
              <i className="bi bi-send cursor-pointer"></i>
              <i className="bi bi-bookmark ms-auto cursor-pointer"></i>
            </div>

            {/* Post Details: Likes & Caption */}
            <div className="post-details p-3 pt-2">
              <p className="fw-bold mb-1" style={{ fontSize: '14px' }}>
                {likedPosts[post.id] ? post.stats.likes + 1 : post.stats.likes} likes
              </p>
              <p className="mb-0" style={{ fontSize: '14px' }}>
                <span className="fw-bold me-2">{post.user.username}</span>
                {post.caption}
              </p>
              <small className="text-muted text-uppercase" style={{ fontSize: '10px' }}>
                View all comments
              </small>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center p-5">
          <div className="spinner-border text-secondary" role="status"></div>
        </div>
      )}
    </div>
  );
}

export default Posts;