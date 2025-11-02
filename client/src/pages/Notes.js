import React, { useState, useEffect } from "react";
import {
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiStar,
  FiFilter,
} from "react-icons/fi";
import axios from "axios";
import NoteEditor from "../components/NoteEditor";
import { API_URL } from "../config";
import "./Notes.css";

const Notes = ({
  notes,
  setNotes,
  fetchNotes,
  selectedCategory,
  setSelectedCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [showCategories, setShowCategories] = useState(false);

  useEffect(() => {
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notes]);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/api/categories`);
      const data = await response.json();
      setCategories(["All", ...data]);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || note.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreateNote = () => {
    setSelectedNote(null);
    setIsEditorOpen(true);
  };

  const handleEditNote = (note) => {
    setSelectedNote(note);
    setIsEditorOpen(true);
  };

  const handleDeleteNote = async (noteId) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        await axios.delete(`${API_URL}/api/notes/${noteId}`);
        fetchNotes();
        if (selectedNote?.id === noteId) {
          setSelectedNote(null);
          setIsEditorOpen(false);
        }
      } catch (error) {
        console.error("Error deleting note:", error);
      }
    }
  };

  const handleToggleFavorite = async (note) => {
    try {
      await axios.put(`${API_URL}/api/notes/${note.id}`, {
        ...note,
        isFavorite: !note.isFavorite,
      });
      fetchNotes();
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="notes-page">
      <div className="notes-header">
        <div>
          <h1 className="page-title">My Notes</h1>
          <p className="page-subtitle">{filteredNotes.length} notes</p>
        </div>
        <button onClick={handleCreateNote} className="create-note-btn">
          <FiPlus /> New Note
        </button>
      </div>

      <div className="notes-controls">
        <div className="search-wrapper">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-wrapper">
          <button
            className="filter-btn"
            onClick={() => setShowCategories(!showCategories)}
          >
            <FiFilter /> {selectedCategory}
          </button>
          {showCategories && (
            <div className="categories-dropdown">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-option ${
                    selectedCategory === cat ? "active" : ""
                  }`}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setShowCategories(false);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="notes-content">
        {filteredNotes.length > 0 ? (
          <div className="notes-list">
            {filteredNotes.map((note) => (
              <div key={note.id} className="note-item">
                <div className="note-item-header">
                  <h3
                    onClick={() => handleEditNote(note)}
                    className="note-item-title"
                  >
                    {note.title}
                  </h3>
                  <div className="note-item-actions">
                    <button
                      onClick={() => handleToggleFavorite(note)}
                      className={`icon-btn ${
                        note.isFavorite ? "favorited" : ""
                      }`}
                      title={
                        note.isFavorite
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                    >
                      <FiStar />
                    </button>
                    <button
                      onClick={() => handleEditNote(note)}
                      className="icon-btn"
                      title="Edit"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="icon-btn delete"
                      title="Delete"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
                <p
                  className="note-item-content"
                  onClick={() => handleEditNote(note)}
                >
                  {note.content.substring(0, 150)}
                  {note.content.length > 150 ? "..." : ""}
                </p>
                <div className="note-item-footer">
                  <span className="note-item-category">{note.category}</span>
                  <span className="note-item-date">
                    {formatDate(note.updatedAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-notes">
            <p>No notes found. Create your first note!</p>
            <button onClick={handleCreateNote} className="create-note-btn">
              <FiPlus /> Create Note
            </button>
          </div>
        )}
      </div>

      {isEditorOpen && (
        <NoteEditor
          note={selectedNote}
          onClose={() => {
            setIsEditorOpen(false);
            setSelectedNote(null);
          }}
          onSave={fetchNotes}
        />
      )}
    </div>
  );
};

export default Notes;
