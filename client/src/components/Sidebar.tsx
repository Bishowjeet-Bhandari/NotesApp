import SidebarNavigation from "./SidebarNavigation";

type SidebarProps = {
  onNewNote: ()=> void;
}

function Sidebar({onNewNote }:SidebarProps) {
  return (
      <aside className="sidebar">
        <h1>NoteSpace</h1>
        <SidebarNavigation onNewNote={onNewNote}/>
      </aside>
  );
}

export default Sidebar;
