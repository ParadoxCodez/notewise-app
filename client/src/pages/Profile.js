import React from 'react';
import { FiUser, FiMail, FiCalendar } from 'react-icons/fi';
import './Profile.css';

const Profile = () => {
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    joinDate: 'January 2024',
    totalNotes: 42,
    favoriteNotes: 8
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1 className="page-title">Profile</h1>
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">
            <div className="avatar-circle">
              <FiUser />
            </div>
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{user.name}</h2>
            <div className="profile-details">
              <div className="detail-item">
                <FiMail className="detail-icon" />
                <span>{user.email}</span>
              </div>
              <div className="detail-item">
                <FiCalendar className="detail-icon" />
                <span>Joined {user.joinDate}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <h3>{user.totalNotes}</h3>
            <p>Total Notes</p>
          </div>
          <div className="stat-card">
            <h3>{user.favoriteNotes}</h3>
            <p>Favorite Notes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

