import { useState, useEffect } from "react";
import ConceptCard from "../components/ConceptCard";

// Ключ для localStorage кешу
const CACHE_KEY = "wikiDefinitionsCache";

export default function Home({ concepts, onAdd, onLearned, onAddToLearn, onSkip }) {
  const [term, setTerm] = useState("");
  const [definition, setDefinition] = useState("");
  const [loading, setLoading] = useState(false);  // Індикатор завантаження
  const [error, setError] = useState(null);  // Для помилок

  // Функція для читання з кешу
  const getFromCache = (termToFetch) => {
    const cache = JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
    return cache[termToFetch] || null;
  };

  // Функція для запису в кеш
  const saveToCache = (termToFetch, def) => {
    const cache = JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
    cache[termToFetch] = def;
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  };

  // Функція для витягування визначення з Wikipedia API з кешуванням і таймаутом
  const fetchDefinition = async (termToFetch) => {
    const cachedDef = getFromCache(termToFetch);
    if (cachedDef) {
      return cachedDef;  // Швидке повернення з кешу
    }

    try {
      setLoading(true);
      setError(null);

      // Додаємо таймаут 10 секунд
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch(
        `https://uk.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(termToFetch)}`,
        { signal: controller.signal }
      );
      clearTimeout(timeoutId);

      const data = await response.json();
      let def = data.extract || "Визначення не знайдено. Спробуйте інший термін.";
      saveToCache(termToFetch, def);  // Зберігаємо в кеш
      return def;
    } catch (error) {
      console.error("Помилка API:", error);
      setError("Помилка завантаження. Перевірте інтернет або спробуйте пізніше.");
      return "Помилка при завантаженні визначення.";
    } finally {
      setLoading(false);
    }
  };

  // Функція для рандомного поняття з кешуванням
  const fetchRandomConcept = async () => {
    try {
      setLoading(true);
      setError(null);

      // Таймаут для рандому
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch("https://uk.wikipedia.org/api/rest_v1/page/random/summary", {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const data = await response.json();
      if (data.title && data.extract) {
        saveToCache(data.title, data.extract);  // Кешуємо відразу
        onAdd({ term: data.title, definition: data.extract });
      }
    } catch (error) {
      console.error("Помилка рандому:", error);
      setError("Помилка завантаження рандомного поняття. Перевірте інтернет.");
    } finally {
      setLoading(false);
    }
  };

  // Автоматично додаємо рандомне, якщо список порожній
  useEffect(() => {
    if (concepts.length === 0) {
      fetchRandomConcept();
    }
  }, [concepts]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (term.trim()) {
      let def = definition.trim();
      if (!def) {
        def = await fetchDefinition(term);  // З кешуванням
      }
      onAdd({ term, definition: def });
      setTerm("");
      setDefinition("");
    }
  };

  return (
    <div className="flex flex-col items-center">
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Поняття"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
        <input
          type="text"
          placeholder="Визначення"
          value={definition}
          onChange={(e) => setDefinition(e.target.value)}
        />
        <button type="submit">Додати</button>
      </form>

      <div className="concepts-list">
        {loading ? (
          <p>Завантажуємо поняття... 👇</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>  // Показуємо помилку
        ) : concepts.length === 0 ? (
          <p>Немає понять. Спробуйте додати вручну.</p>  // Fallback, якщо офлайн
        ) : (
          <ConceptCard
            key={concepts[0].id || 0}
            term={concepts[0].term}
            definition={concepts[0].definition}
            onLearned={() => onLearned(concepts[0].id)}
            onAddToLearn={() => onAddToLearn(concepts[0])}
            onSkip={() => onSkip(concepts[0].id)}
            variant="default"
          />
        )}
      </div>
    </div>
  );
}