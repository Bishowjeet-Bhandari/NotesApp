import SidebarNavigation from "./SidebarNavigation";
import type { Note } from "../types/note";
import NoteList from "./NoteList";

type SidebarProps = {
  notes: Note[];
  activeNoteID : string;
  onSelectNote: (noteID: string)=>void
  onNewNote: ()=> void;
}

function Sidebar({notes, activeNoteID, onSelectNote, onNewNote }:SidebarProps) {
  return (
      <aside className="sidebar">
        <h1>NoteSpace</h1>
        <SidebarNavigation onNewNote={onNewNote}/>
        <NoteList notes={notes} activeNoteID={activeNoteID} onSelectNote={onSelectNote} />
      </aside>
  );
}

export default Sidebar;
