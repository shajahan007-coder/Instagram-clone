import React from 'react'
import Feed from './Feed.jsx'
import Suggestions from './Suggestions.jsx'

function App() {
  return (
    /* We use a standard container here. 
       The Sidebar is already handled by AppLayout in main.jsx 
    */
    <div className="d-flex justify-content-center gap-4 py-4">
      {/* Feed Section (Stories + Posts) */}
      <div style={{ maxWidth: '630px', width: '100%' }}>
        <Feed />
      </div>

      {/* Suggestions Section - Hidden on smaller screens to match Instagram */}
      <div className="d-none d-lg-block" style={{ width: '320px' }}>
        <Suggestions />
      </div>
    </div>
  )
}

export default App