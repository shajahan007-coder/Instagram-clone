import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

function ViewStory() {
  const { id, tot } = useParams();
  const [story, setStory] = useState(null);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  // Keyboard Navigation (Arrow keys)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') navigate('/');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [id, tot]);

  useEffect(() => {
    fetch(`http://localhost:3000/story/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setStory(data);
        setProgress(0);
      })
      .catch((err) => console.log(err));
  }, [id]);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + 1.5; // Slightly faster for a better feel
      });
    }, 50);
    return () => clearInterval(timer);
  }, [id, tot]);

  const handleNext = () => {
    if (Number(id) < Number(tot)) {
      navigate(`/story/${Number(id) + 1}/${tot}`);
    } else {
      navigate('/');
    }
  };

  const handlePrev = () => {
    if (Number(id) > 1) {
      navigate(`/story/${Number(id) - 1}/${tot}`);
    }
  };

  if (!story) return <div className="loading-screen">Loading Story...</div>;

  return (
    <div className="story-viewer-bg">
      {/* Dynamic Background Blur (Makes it look premium) */}
      <div 
        className="story-blur-bg" 
        style={{ backgroundImage: `url(${story.media_url})` }}
      ></div>

      <div className="story-content-container">
        {/* Progress Bars */}
        <div className="story-progress-container">
          {Array.from({ length: tot }).map((_, index) => (
            <div key={index} className="progress-track">
              <div 
                className="progress-fill" 
                style={{ 
                  width: index + 1 < id ? '100%' : index + 1 == id ? `${progress}%` : '0%' 
                }}
              ></div>
            </div>
          ))}
        </div>

        {/* User Header */}
        <div className="story-header">
          <div className="d-flex align-items-center">
            <img src={story.media_url} className="story-avatar" alt="user" />
            <span className="text-white fw-bold small">{story.username}</span>
            <span className="text-white-50 ms-2 small">12h</span>
          </div>
          <X className="close-icon" onClick={() => navigate('/')} />
        </div>

        {/* Image Container */}
        <div className="story-media-wrapper shadow-lg">
          <img className="story-full-img" src={story.media_url} alt="story" />
        </div>

        {/* Desktop Navigation Buttons */}
        <button className="nav-btn prev" onClick={handlePrev} disabled={id <= 1}>
          <ChevronLeft size={32} />
        </button>
        <button className="nav-btn next" onClick={handleNext}>
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
}

export default ViewStory;