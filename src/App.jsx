import { useState } from "react";
import Navbar from "./components/Navbar";
import PasswordInput from "./components/PasswordInput";
import StrengthMeter from "./components/StrengthMeter";
import Suggestions from "./components/Suggestions";
import PasswordGenerator from "./components/PasswordGenerator";

import {
  analyzePassword,
  suggestBetterPassword,
  checkUniqueness
} from "./utils";

function App() {
  const [password, setPassword] = useState("");

  const result = analyzePassword(password);

  const suggestedPassword =
    suggestBetterPassword(password);

  const uniquenessData =
    checkUniqueness(password);

  return (
    <div>
      <Navbar />

      <div className="container">
        <h1>Password Strength Analyzer</h1>

        <PasswordInput
          password={password}
          setPassword={setPassword}
        />

        <StrengthMeter
          strength={result.strength}
          score={result.score}
        />

        <Suggestions feedback={result.feedback} />

        {password && (
          <div className="suggested-password">
            <h3>Suggested Strong Password</h3>
            <p>{suggestedPassword}</p>
          </div>
        )}

        {password && (
          <div className="uniqueness-box">
            <h3>Password Uniqueness</h3>

            <p>
              Uniqueness:
              <strong>
                {" "}
                {uniquenessData.uniqueness}
              </strong>
            </p>

            <p>
              Entropy Score:
              <strong>
                {" "}
                {uniquenessData.entropy} bits
              </strong>
            </p>
          </div>
        )}

        <PasswordGenerator
          setPassword={setPassword}
        />
      </div>
    </div>
  );
}

export default App;