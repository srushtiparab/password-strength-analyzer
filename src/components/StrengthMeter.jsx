function StrengthMeter({ strength, score }) {
  return (
    <div className="strength-section">
      <div className="meter">
        <div
          className={`meter-fill ${strength.toLowerCase()}`}
          style={{ width: `${(score / 5) * 100}%` }}
        ></div>
      </div>

      <p>
        Strength: <strong>{strength}</strong>
      </p>
    </div>
  );
}

export default StrengthMeter;
