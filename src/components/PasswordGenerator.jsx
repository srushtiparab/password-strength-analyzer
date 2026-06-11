import { generatePassword } from "../utils";

function PasswordGenerator({ setPassword }) {
  const handleGenerate = () => {
    const newPassword = generatePassword();
    setPassword(newPassword);
  };

  return (
    <div className="generator">
      <button onClick={handleGenerate}>
        Generate Strong Password
      </button>
    </div>
  );
}

export default PasswordGenerator;
