import React from "react";
import ConceptCard from "../components/ConceptCard";  // Додаємо імпорт

export default function ToLearn({ toLearn, onLearned }) {
  return (
    <div className="concepts-list"> 
      {toLearn.length === 0 ? (
        <p className="text-gray-500">Немає понять у списку «Хочу вивчити».</p>
      ) : (
        toLearn.map((concept) => (
          <ConceptCard
            key={concept.id}
            term={concept.term}
            definition={concept.definition}
            onLearned={() => onLearned(concept.id)}
            variant="to-learn"  // Світло-синій фон
          />
        ))
      )}
    </div>
  );
}