import React, { useState } from "react";
import SegmentModal from "./components/SegmentModal";
import "./App.css";

const App = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className={`app-background ${showModal ? "blurred" : ""}`}>
      
      <header className="header-bar">
        <span className="back-arrow">←</span>
        <span className="header-title">View Audience</span>
      </header>

      
      <main className="content-section">
        <button className="outline-btn" onClick={() => setShowModal(true)}>
          Save segment
        </button>
      </main>

      
      {showModal && <SegmentModal onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default App;
