import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', paddingTop: '3rem' }}>
      <h2>404 — Page not found</h2>
      <p>The page you requested doesn’t exist. Try the home page instead.</p>
      <Link to="/">Home</Link>
    </div>
  );
}