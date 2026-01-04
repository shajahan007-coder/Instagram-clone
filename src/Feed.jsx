import React from 'react'
import Story from './Story.jsx'
import Posts from './Posts.jsx'

function Feed() {
  return (
    // 'mx-auto' centers the feed, and we limit the width to match Instagram's desktop feel
    <div className='feed-container mx-auto mt-4' style={{ maxWidth: '630px' }}>
        <div className='mb-4'>
            <Story />
        </div>
        <div className='post-section'>
            <Posts />
        </div>
    </div>
  )
}

export default Feed