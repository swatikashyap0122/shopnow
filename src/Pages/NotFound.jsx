import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div style={{textAlign: 'center', padding: '100px 20px', minHeight: '60vh'}}>
      <h1 style={{fontSize: '80px', color: '#667eea', margin: 0}}>404</h1>
      <h2 style={{fontSize: '30px', margin: '20px 0'}}>Page Not Found</h2>
      <p style={{color: '#666', marginBottom: '30px'}}>
        Oops! Jo page dhundh rahe ho wo exist nahi karta.
      </p>
      <Link to="/" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '12px 30px',
        borderRadius: '25px',
        textDecoration: 'none',
        fontWeight: '600'
      }}>
        Go Back Home
      </Link>
    </div>
  )
}

export default NotFound