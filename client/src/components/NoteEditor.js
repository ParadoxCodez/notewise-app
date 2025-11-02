import React, { useState, useEffect } from "react";
import { FiX, FiSave, FiTag } from "react-icons/fi";
import axios from "axios";
import { API_URL } from "../config";
import "./NoteEditor.css";

const NoteEditor = ({ note, onClose, onSave }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [showCategoryInput, setShowCategoryInput] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setCategory(note.category || "General");
    }
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note]);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/api/categories`);
      const data = await response.json();
      setCategories(["General", ...data.filter((c) => c !== "General")]);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleSave = async () => {
    try {
      const noteData = {
        title: title || "Untitled Note",
        content,
        category: category || "General",
      };

      if (note) {
        await axios.put(`${API_URL}/api/notes/${note.id}`, {
          ...note,
          ...noteData,
        });
      } else {
        await axios.post(`${API_URL}/api/notes`, noteData);
      }

      onSave();
      onClose();
    } catch (error) {
      console.error("Error saving note:", error);
      alert("Failed to save note. Please try again.");
    }
  };

  const handleAddCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      setCategory(newCategory.trim());
      setCategories([...categories, newCategory.trim()]);
      setNewCategory("");
      setShowCategoryInput(false);
    }
  };

  return (
    <div className="editor-overlay">
      <div className="editor-container">
        <div className="editor-header">
          <div className="editor-header-left">
            <FiTag className="editor-icon" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="category-select"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {!showCategoryInput && (
              <button
                onClick={() => setShowCategoryInput(true)}
                className="add-category-btn"
              >
                + Add Category
              </button>
            )}
            {showCategoryInput && (
              <div className="category-input-group">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddCategory()}
                  placeholder="New category"
                  className="category-input"
                  autoFocus
                />
                <button
                  onClick={handleAddCategory}
                  className="save-category-btn"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setShowCategoryInput(false);
                    setNewCategory("");
                  }}
                  className="cancel-category-btn"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
          <div className="editor-header-right">
            <button onClick={handleSave} className="save-btn">
              <FiSave /> Save
            </button>
            <button onClick={onClose} className="close-btn">
              <FiX />
            </button>
          </div>
        </div>
        <div className="editor-content">
          <input
            type="text"
            placeholder="Note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="editor-title-input"
          />
          <textarea
            placeholder="Start writing your note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="editor-textarea"
          />
        </div>
      </div>
    </div>
  );
};

export default NoteEditor;
