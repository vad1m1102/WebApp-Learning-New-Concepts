
import React from "react";
import ConceptCard from "../components/ConceptCard";  // Додаємо імпорт

export default function Learned({ learned }) {
  return (
    <div className="concepts-list">  
      {learned.length === 0 ? (
        <p className="text-gray-500">Ще нічого не вивчено.</p>
      ) : (
        learned.map((concept) => (
          <ConceptCard
            key={concept.id}
            term={concept.term}
            definition={concept.definition}
            variant="learned"  // Світло-зелений фон
          />
        ))
      )}
    </div>
  );
}