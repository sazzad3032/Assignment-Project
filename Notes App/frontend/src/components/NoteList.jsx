const NoteList = ({ notes, setEditingNote, deleteNote }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map(note => (
        <div key={note._id} className="border p-4 rounded shadow">
          <h2 className="font-bold text-lg mb-2">{note.title}</h2>
          <p className="mb-2">{note.content}</p>
          <div className="flex justify-between">
            <button
              onClick={() => setEditingNote(note)}
              className="bg-yellow-400 text-white px-3 py-1 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => deleteNote(note._id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
