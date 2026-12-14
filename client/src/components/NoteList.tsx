import type { Note } from "../types/note"

type NoteListProps = {
    notes: Note[];
    activeNoteID: string;
    onSelectNote: (noteID: string) => void;
}

function NoteList({notes, activeNoteID, onSelectNote}: NoteListProps){
    return(
        <div className="note-list">
            {notes.map((note)=> <button className = "added-note" key = {note.id} onClick={() => onSelectNote(note.id)}>{note.title || "New Note"}</button>)}
        </div>
    )
}

export default NoteList