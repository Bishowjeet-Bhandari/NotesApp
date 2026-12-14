type SidebarNavigationProps = {
  onNewNote: ()=> void
}

function SidebarNavigation({onNewNote}: SidebarNavigationProps) {
  return (
    <nav>
        <button type = "button" className="sidebar-button" onClick={onNewNote}> +New Note </button>
        <button type = "button" className="sidebar-button"> Search </button>
        <button type = "button" className="sidebar-button"> All notes </button>
    </nav>
  );
}

export default SidebarNavigation;
