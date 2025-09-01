import React from 'react'

function Test() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Wildlife Dashboard Test</h1>
      <p>If you can see this, React is working!</p>
      <div style={{ marginTop: '20px' }}>
        <button onClick={() => alert('Button works!')}>Test Button</button>
      </div>
    </div>
  )
}

export default Test