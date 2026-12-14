import "./App.css";
import Sidebar from "./components/Sidebar";
import Editor from "./components/Editor";
import { useState } from "react";
import type { Note } from "./types/note";

function App() {
  const initialNotes: Note[] = [
    {
      id: "welcome-note",
      title: "",
      content: "",
    },
  ];
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [activeNoteID, setActiveNoteID] = useState(initialNotes[0].id);

  const handleTitleChange = (newTitle: string) => {
    setNotes((previousNotes) => {
      return previousNotes.map((note) => {
        if (note.id === activeNoteID) {
          return { ...note, title: newTitle };
        }
        return note;
      });
    });
  };
  const handleContentChange = (newContent: string) => {
    setNotes((previousNotes) => {
      return previousNotes.map((note) => {
        if (note.id === activeNoteID) {
          return { ...note, content: newContent };
        }
        return note;
      });
    });
  };

  const activeNote = notes.find((note) => note.id === activeNoteID);

  if (!activeNote) {
    return <p> Note not found. </p>;
  }

  const handleNewNote = () => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: "",
      content: "",
    };
    setNotes((previousNotes) => {
      return [newNote, ...previousNotes];
    });
    setActiveNoteID(newNote.id);
  };

  return (
    <div className="app-layout">
      <Sidebar notes = {notes} activeNoteID= {activeNoteID} onSelectNote={setActiveNoteID} onNewNote={handleNewNote} />
      <Editor
        note={activeNote}
        onTitleChange={handleTitleChange}
        onContentChange={handleContentChange}
      />
    </div>
  );
}

export default App;
