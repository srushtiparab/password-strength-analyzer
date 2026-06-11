function Suggestions({ feedback }) {
  return (
    <div className="suggestions">
      <h3>Suggestions</h3>

      {feedback.length === 0 ? (
        <p className="good">Excellent Password 🔥</p>
      ) : (
        <ul>
          {feedback.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Suggestions;
