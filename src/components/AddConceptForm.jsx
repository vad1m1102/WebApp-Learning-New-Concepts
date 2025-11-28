import { useState } from "react";

export default function AddConceptForm({ onAdd }) {
  const [term, setTerm] = useState("");
  const [definition, setDefinition] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!term || !definition) return;
    onAdd({ term, definition });
    setTerm("");
    setDefinition("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Введіть поняття"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
      <input
        type="text"
        placeholder="Введіть визначення"
        value={definition}
        onChange={(e) => setDefinition(e.target.value)}
      />
      <button type="submit">Додати</button>
    </form>
  );
}
