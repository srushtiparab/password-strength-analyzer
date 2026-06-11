import { useState } from "react";

function PasswordInput({ password, setPassword }) {
  const [show, setShow] = useState(false);

  return (
    <div className="input-section">
      <input
        type={show ? "text" : "password"}
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default PasswordInput;
