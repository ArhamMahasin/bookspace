import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import BookDetail from "./pages/BookDetail";
import Favorites from "./pages/Favorites";
import Collection from "./pages/Collection";
import AddBook from "./pages/AddBook";
import NotFound from "./pages/NotFound";

import "./pages.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route path="explore" element={<Explore />} />

        <Route path="books/:bookId" element={<BookDetail />} />

        <Route path="favorites" element={<Favorites />} />

        <Route path="collection" element={<Collection />} />

        <Route path="add-book" element={<AddBook />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
