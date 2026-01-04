import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Story() {
  const [stories, setStories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/story')
      .then((res) => res.json())
      .then((data) => setStories(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className='stories-container d-flex align-items-center py-3 px-2'>
      {stories.length > 0 ? (
        stories.map((story) => (
          <div 
            key={story.id} 
            className='story-item d-flex flex-column align-items-center mx-2 cursor-pointer'
            // Fixed navigation: Use relative path, not the full localhost URL
            onClick={() => navigate(`/story/${story.id}/${stories.length}`)}
          >
            <div className='gradient-border-wrap'>
              <div className='white-inner-border'>
                <img 
                  className='story-img rounded-circle' 
                  src={story.media_url} 
                  alt={story.username} 
                />
              </div>
            </div>
            <span className='story-username text-truncate mt-1'>
              {story.username}
            </span>
          </div>
        ))
      ) : (
        // Simple skeleton loaders while fetching
        [1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="story-skeleton mx-2"></div>
        ))
      )}
    </div>
  );
}

export default Story;