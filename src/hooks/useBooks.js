
import { useState, useEffect } from "react";
import { searchBooks } from "../services/bookService";

function useBooks(query = "fiction", options = {}) {
    const [books, setBooks] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const page = options.page ?? 1;
    const limit = options.limit ?? 12;
    const sort = options.sort ?? "";
    const refreshKey = options.refreshKey ?? 0;

    useEffect(() => {
        const controller = new AbortController();

        async function fetchBooks() {
            setLoading(true);
            setError(null);

            try {
                const result = await searchBooks(query, {
                    page,
                    limit,
                    sort,
                    signal: controller.signal,
                });

                setBooks(result.books);
                setTotal(result.total);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message || "Terjadi kesalahan.");
                    setBooks([]);
                    setTotal(0);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchBooks();

        return () => controller.abort();
    }, [query, page, limit, sort, refreshKey]);

    return {
        books,
        total,
        loading,
        error,
    };
}

export default useBooks;
