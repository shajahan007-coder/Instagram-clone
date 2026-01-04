import React from 'react'
import { useNavigate, NavLink } from 'react-router-dom'

function Sidebar() { // Capitalized 'S' for component naming convention
  const navigate = useNavigate();

  return (
    <div className='m-3 position-relative d-flex flex-column justify-content-between vh-100 pb-5'>
      <div className='side d-flex flex-column gap-3'>
        <img 
          className="logo-text mb-4" 
          src="src/assets/instagram text.webp" 
          alt="Instagram" 
          style={{ width: '103px', cursor: 'pointer' }}
          onClick={() => navigate('/')}
        />

        {/* Home */}
        <NavLink to="/" className={({ isActive }) => isActive ? 'side-link active' : 'side-link'}>
          <i className="bi bi-house-door-fill"></i>
          <span>Home</span>
        </NavLink>

        {/* Search */}
        <div className='side-link'><i className="bi bi-search"></i><span>Search</span></div>

        {/* Explore */}
        <div className='side-link'><i className="bi bi-compass"></i><span>Explore</span></div>

        {/* Reels - Fixed local navigation */}
        <div className='side-link' onClick={() => navigate('/story/1/3')}>
          <i className="bi bi-collection-play-fill"></i>
          <span>Reels</span>
        </div>

        {/* Messages */}
        <div className='side-link'><i className="bi bi-chat-dots"></i><span>Messages</span></div>

        {/* Notifications */}
        <div className='side-link'><i className="bi bi-suit-heart-fill"></i><span>Notifications</span></div>

        {/* Create */}
        <div className='side-link'><i className="bi bi-plus-square"></i><span>Create</span></div>

        {/* Profile */}
        <NavLink to="/profile" className={({ isActive }) => isActive ? 'side-link active' : 'side-link'}>
          <i className="bi bi-person-circle"></i>
          <span>Profile</span>
        </NavLink>
      </div>

      {/* Bottom Section */}
      <div className='d-flex flex-column gap-3 mb-5'>
        <div className='side-link'><i className="bi bi-threads"></i><span>Threads</span></div>
        <div className='side-link'><i className="bi bi-list"></i><span>More</span></div>
      </div>
    </div>
  )
}

export default Sidebar;