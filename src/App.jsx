import { useState } from "react";
import Popup from "./components/Popup";
import "./App.css";

function App() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="container">
      <h1>Welcome to My Website</h1>
      <p>Click below to open the Login Page inside a popup.</p>

      <button className="open-btn" onClick={() => setShowPopup(true)}>
        Open Login Page
      </button>
      {showPopup && <Popup onClose={() => setShowPopup(false)} />}
    </div>
  );
}

export default App;
