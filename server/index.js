const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Data file path
const DATA_FILE = path.join(__dirname, 'data', 'notes.json');

// Ensure data directory exists
const dataDir = path.dirname(DATA_FILE);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({ notes: [], categories: [] }, null, 2));
}

// Helper function to read data
const readData = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { notes: [], categories: [] };
  }
};

// Helper function to write data
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Routes

// Get all notes
app.get('/api/notes', (req, res) => {
  const data = readData();
  res.json(data.notes);
});

// Get single note
app.get('/api/notes/:id', (req, res) => {
  const data = readData();
  const note = data.notes.find(n => n.id === req.params.id);
  if (note) {
    res.json(note);
  } else {
    res.status(404).json({ error: 'Note not found' });
  }
});

// Create note
app.post('/api/notes', (req, res) => {
  const data = readData();
  const newNote = {
    id: uuidv4(),
    title: req.body.title || 'Untitled Note',
    content: req.body.content || '',
    category: req.body.category || 'General',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isFavorite: req.body.isFavorite || false,
    isArchived: req.body.isArchived || false
  };
  data.notes.push(newNote);
  writeData(data);
  res.status(201).json(newNote);
});

// Update note
app.put('/api/notes/:id', (req, res) => {
  const data = readData();
  const noteIndex = data.notes.findIndex(n => n.id === req.params.id);
  if (noteIndex !== -1) {
    data.notes[noteIndex] = {
      ...data.notes[noteIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    writeData(data);
    res.json(data.notes[noteIndex]);
  } else {
    res.status(404).json({ error: 'Note not found' });
  }
});

// Delete note
app.delete('/api/notes/:id', (req, res) => {
  const data = readData();
  const noteIndex = data.notes.findIndex(n => n.id === req.params.id);
  if (noteIndex !== -1) {
    data.notes.splice(noteIndex, 1);
    writeData(data);
    res.json({ message: 'Note deleted successfully' });
  } else {
    res.status(404).json({ error: 'Note not found' });
  }
});

// Get categories
app.get('/api/categories', (req, res) => {
  const data = readData();
  const categories = [...new Set(data.notes.map(note => note.category))];
  res.json(categories);
});

// Search notes
app.get('/api/notes/search/:query', (req, res) => {
  const data = readData();
  const query = req.params.query.toLowerCase();
  const filteredNotes = data.notes.filter(note => 
    note.title.toLowerCase().includes(query) || 
    note.content.toLowerCase().includes(query)
  );
  res.json(filteredNotes);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

