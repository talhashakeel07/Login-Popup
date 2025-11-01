import { useState } from "react";

function LoginPage({ onClose }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter both username and password!");
      return;
    }

    alert(`Logged in as ${username} (demo only)`);
    onClose(); // close popup
  };

  return (
    <form onSubmit={handleSubmit} className="modal-body">
      <div>
        <label>Username</label>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>Password</label>
        <div className="password-wrap">
          <input
            type={passwordVisible ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="toggle-pass"
            onClick={() => setPasswordVisible(!passwordVisible)}
          >
            {passwordVisible ? "🙈" : "👁️"}
          </button>
        </div>
      </div>

      <div className="modal-footer">
        <button type="button" className="btn secondary" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn primary">
          Login
        </button>
      </div>
    </form>
  );
}

export default LoginPage;
