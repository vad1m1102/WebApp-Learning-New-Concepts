import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import ToLearn from "./pages/ToLearn";
import Learned from "./pages/Learned";

export default function App() {
  const [concepts, setConcepts] = useState([]);
  const [toLearn, setToLearn] = useState([]);
  const [learned, setLearned] = useState([]);

  // 📥 LocalStorage
  useEffect(() => {
    setConcepts(JSON.parse(localStorage.getItem("concepts")) || []);
    setToLearn(JSON.parse(localStorage.getItem("toLearn")) || []);
    setLearned(JSON.parse(localStorage.getItem("learned")) || []);
  }, []);

  // 💾 Save
  useEffect(() => localStorage.setItem("concepts", JSON.stringify(concepts)), [concepts]);
  useEffect(() => localStorage.setItem("toLearn", JSON.stringify(toLearn)), [toLearn]);
  useEffect(() => localStorage.setItem("learned", JSON.stringify(learned)), [learned]);

  // ➕ Додати
  const addConcept = (newConcept) => setConcepts([...concepts, { id: Date.now(), ...newConcept }]);
  
  const markLearned = (id) => {
    const found = concepts.find(c => c.id === id) || toLearn.find(c => c.id === id);
    if (found) setLearned([...learned, found]);
    setConcepts(concepts.filter(c => c.id !== id));
    setToLearn(toLearn.filter(c => c.id !== id));
  };
  
  const addToLearn = (concept) => {
    if (!toLearn.some(c => c.id === concept.id)) {
      setToLearn([...toLearn, concept]);
      setConcepts(concepts.filter(c => c.id !== concept.id));  // Додаємо: видаляємо з Home
    }
  };

  const skipConcept = (id) => {
  setConcepts(concepts.filter(c => c.id !== id));
};


  return (
    <Router>
      <Header 
      toLearnCount={toLearn.length}
      learnedCount={learned.length}
      />
      <Routes>
        <Route path="/" element={
          <Home
            concepts={concepts}
            onAdd={addConcept}
            onLearned={markLearned}
            onAddToLearn={addToLearn}
            onSkip={skipConcept}
          />
        } />
        <Route path="/to-learn" element={<ToLearn toLearn={toLearn} onLearned={markLearned} />} />
        <Route path="/learned" element={<Learned learned={learned} />} />
      </Routes>
    </Router>
  );
}