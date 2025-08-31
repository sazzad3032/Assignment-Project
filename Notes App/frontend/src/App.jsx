import { useState, useEffect } from "react";
import axios from "axios";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);

  const fetchNotes = async () => {
    const res = await axios.get("http://localhost:5000/api/notes");
    setNotes(res.data);
  };

  useEffect(() => { fetchNotes(); }, []);

  const addNote = async (note) => {
    const res = await axios.post("http://localhost:5000/api/notes", note);
    setNotes([res.data, ...notes]);
  };

  const updateNote = async (id, updatedNote) => {
    const res = await axios.put(`http://localhost:5000/api/notes/${id}`, updatedNote);
    setNotes(notes.map(note => note._id === id ? res.data : note));
    setEditingNote(null);
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/api/notes/${id}`);
    setNotes(notes.filter(note => note._id !== id));
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Notes App</h1>
      <NoteForm addNote={addNote} editingNote={editingNote} updateNote={updateNote} />
      <NoteList notes={notes} setEditingNote={setEditingNote} deleteNote={deleteNote} />
    </div>
  );
}

export default App;
