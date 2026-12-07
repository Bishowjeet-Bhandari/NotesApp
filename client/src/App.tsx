import "./App.css";
import Sidebar from "./components/Sidebar";
import Editor from "./components/Editor";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <Editor />
    </div>
  );
}

export default App;
