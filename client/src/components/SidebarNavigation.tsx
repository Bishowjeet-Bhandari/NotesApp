type SidebarNavigationProps = {
  onNewNote: ()=> void
}

function SidebarNavigation({onNewNote}: SidebarNavigationProps) {
  return (
    <nav>
        <button type = "button" className="new-note" onClick={onNewNote}> +New Note </button>
        <button type = "button" className="search"> Search </button>
        <button type = "button" className="all-notes"> All notes </button>
    </nav>
  );
}

export default SidebarNavigation;
