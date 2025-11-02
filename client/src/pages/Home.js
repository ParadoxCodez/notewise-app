import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiPlus, FiFileText, FiStar, FiClock } from 'react-icons/fi';
import './Home.css';

const Home = ({ notes, searchQuery, setSearchQuery }) => {
  const [recentNotes, setRecentNotes] = useState([]);

  useEffect(() => {
    const sorted = [...notes]
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, 6);
    setRecentNotes(sorted);
  }, [notes]);

  const favoriteNotes = notes.filter(note => note.isFavorite);
  const totalNotes = notes.length;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="home">
      <div className="home-header">
        <div>
          <h1 className="home-title">Welcome Back!</h1>
          <p className="home-subtitle">You have {totalNotes} notes</p>
        </div>
        <Link to="/notes" className="new-note-btn">
          <FiPlus /> New Note
        </Link>
      </div>

      <div className="search-container">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search your notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-icon">
            <FiFileText />
          </div>
          <div className="stat-info">
            <h3>{totalNotes}</h3>
            <p>Total Notes</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FiStar />
          </div>
          <div className="stat-info">
            <h3>{favoriteNotes.length}</h3>
            <p>Favorites</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FiClock />
          </div>
          <div className="stat-info">
            <h3>{recentNotes.length}</h3>
            <p>Recent</p>
          </div>
        </div>
      </div>

      <div className="recent-notes-section">
        <div className="section-header">
          <h2>Recent Notes</h2>
          <Link to="/notes" className="view-all-link">View All</Link>
        </div>
        {recentNotes.length > 0 ? (
          <div className="notes-grid">
            {recentNotes.map((note) => (
              <Link key={note.id} to={`/notes`} className="note-card-preview">
                <div className="note-card-header">
                  <h3>{note.title}</h3>
                  {note.isFavorite && <FiStar className="favorite-icon" />}
                </div>
                <p className="note-preview">
                  {note.content.substring(0, 100)}
                  {note.content.length > 100 ? '...' : ''}
                </p>
                <div className="note-meta">
                  <span className="note-category">{note.category}</span>
                  <span className="note-date">{formatDate(note.updatedAt)}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <FiFileText className="empty-icon" />
            <p>No notes yet. Create your first note!</p>
            <Link to="/notes" className="create-btn">Create Note</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;

