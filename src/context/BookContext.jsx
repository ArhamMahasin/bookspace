import { createContext, useContext, useState } from "react";

const BookContext = createContext(null);

const FAVORITES_KEY = "bookspace-favorites";
const COLLECTION_KEY = "bookspace-collection";
const LOCAL_BOOKS_KEY = "bookspace-local-books";

function getStoredData(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error(`Failed to read ${key}:`, error);
    return [];
  }
}

export function BookProvider({ children }) {
  const [favorites, setFavorites] = useState(() =>
    getStoredData(FAVORITES_KEY),
  );

  const [collection, setCollection] = useState(() =>
    getStoredData(COLLECTION_KEY),
  );

  const [localBooks, setLocalBooks] = useState(() =>
    getStoredData(LOCAL_BOOKS_KEY),
  );

  // Save data to localStorage whenever state changes
  function saveData(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Failed to save ${key}:`, error);
    }
  }

  // FAVORITES
  function toggleFavorite(book) {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === book.id);

      const updated = exists
        ? prev.filter((item) => item.id !== book.id)
        : [...prev, book];

      saveData(FAVORITES_KEY, updated);

      return updated;
    });
  }

  function isFavorite(bookId) {
    return favorites.some((book) => book.id === bookId);
  }

  // COLLECTION
  function addToCollection(book) {
    setCollection((prev) => {
      const exists = prev.some((item) => item.id === book.id);

      if (exists) return prev;

      const updated = [...prev, book];

      saveData(COLLECTION_KEY, updated);

      return updated;
    });
  }

  function removeFromCollection(bookId) {
    setCollection((prev) => {
      const updated = prev.filter((book) => book.id !== bookId);

      saveData(COLLECTION_KEY, updated);

      return updated;
    });
  }

  // LOCAL BOOKS
  function addLocalBook(book) {
    const newBook = {
      ...book,
      id: `local-${Date.now()}`,
      isLocal: true,
      createdAt: new Date().toISOString(),
    };

    setLocalBooks((prev) => {
      const updated = [...prev, newBook];

      saveData(LOCAL_BOOKS_KEY, updated);

      return updated;
    });

    return newBook;
  }

  function removeLocalBook(bookId) {
    setLocalBooks((prev) => {
      const updated = prev.filter((book) => book.id !== bookId);

      saveData(LOCAL_BOOKS_KEY, updated);

      return updated;
    });
  }

  const value = {
    favorites,
    collection,
    localBooks,

    toggleFavorite,
    isFavorite,

    addToCollection,
    removeFromCollection,

    addLocalBook,
    removeLocalBook,
  };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
}

export function useBooksContext() {
  const context = useContext(BookContext);

  if (!context) {
    throw new Error("useBooksContext must be used inside BookProvider");
  }

  return context;
}
