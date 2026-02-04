import React from 'react';
import Features from './Features';
import Nav from './Nav';
import '../assets/css/Land.css';

function Land({ user }) {
  return (
    <div>
      <Nav user={user} />
      <Features user={user} />
    </div>
  );
}

export default Land;
