import React from 'react';
import '../styles/profile-photo.css';

function ProfilePhoto() {
  return (
    <div className="profile-photo-container">
      <img 
        src={`${import.meta.env.BASE_URL}images/profile.jpg`} width="460" height="460" fetchPriority="high" decoding="async" 
        alt="Luis Jacobo Santos Roy" 
        className="profile-photo"
      />
      <div className="profile-border"></div>
    </div>
  );
}

export default ProfilePhoto;
