import React from 'react'

export function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(14,165,233,0.1)',
      padding: 20, textAlign: 'center',
      fontSize: '0.72rem', color: 'rgba(255,255,255,0.2)',
      background: 'rgba(6,14,26,0.6)', backdropFilter: 'blur(12px)',
    }}>
      <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>DeadHour</span>
      {' '}— Built with React, TypeScript &amp;{' '}
      <a href="https://aws.amazon.com/amplify/" target="_blank" rel="noreferrer" style={{ color: '#0ea5e9' }}>
        AWS Amplify
      </a>
      {' '}· AWS Hackathon 2026 · #commercial-potential
    </footer>
  )
}
