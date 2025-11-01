import LoginPage from "./loginpage";

function popup({ onClose }) {
  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        <div className="modal-header">
          <h2>Login</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {/* ✅ Login Page is loaded here */}
        <LoginPage onClose={onClose} />
      </div>
    </div>
  );
}

export default popup;
