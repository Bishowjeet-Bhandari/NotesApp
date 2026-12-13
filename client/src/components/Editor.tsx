import type { Note } from "../types/note";

type EditorProps = {
  note: Note;
  onTitleChange: (newTitle: string) => void;
  onContentChange: (newContent: string) => void;
};

function Editor({ note, onTitleChange, onContentChange }: EditorProps) {
  return (
    <main className="editor">
      <input
        value={note.title}
        onChange={(event) => onTitleChange(event.target.value)}
        placeholder="Note Title"
      />
      <textarea
        value={note.content}
        onChange={(event) => onContentChange(event.target.value)}
        placeholder="Write your notes here!"
      />
    </main>
  );
}

export default Editor;
