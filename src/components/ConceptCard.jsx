import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ConceptCard({ term, definition, onLearned, onAddToLearn, onSkip, variant = "default" }) {
  const [hovered, setHovered] = useState(false);
  const [swiped, setSwiped] = useState(null);

  const variantClasses = {
    default: "",
    "to-learn": "card-blue",
    learned: "card-green",
  };

  const handleLearned = () => {
    setSwiped("left");
    setTimeout(() => {
      onLearned?.();
      setSwiped(null);
    }, 300);
  };

  const handleToLearn = () => {
    setSwiped("right");
    setTimeout(() => {
      onAddToLearn?.();
      setSwiped(null);
    }, 300);
  };

  const handleSkip = () => {
  setSwiped("skip");
  setTimeout(() => {
    onSkip?.();
    setSwiped(null);
  }, 300);
};

  return (
    <AnimatePresence mode="wait">
      {!swiped && (
        <motion.div
          key={term}
          className={`concept-card ${variantClasses[variant]}`}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{
          opacity: 0,
          x: swiped === "left" ? -200 : swiped === "right" ? 200 : 0,
          y: swiped === "skip" ? 200 : 0,
          rotate: swiped === "left" ? -15 : swiped === "right" ? 15 : swiped === "skip" ? 0 : 0,
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <h3>{term}</h3>
          <p>{definition}</p>

          <motion.div
            className="actions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
            transition={{ duration: 0.2 }}
          >
            {onLearned && (
              <button className="learned-btn" onClick={handleLearned}>
                ✅ Вивчено
              </button>
            )}
            {onAddToLearn && (
              <button className="tolearn-btn" onClick={handleToLearn}>
                ⭐ Хочу вивчити
              </button>
            )}
            {onSkip && (
             <button className="skip-btn" onClick={handleSkip}>
             ❌ Пропустити
             </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}