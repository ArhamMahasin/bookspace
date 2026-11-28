
import { useState, useEffect } from "react";
import { getBookDetail } from "../services/bookService";

function useBookDetail(bookId) {
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!bookId) return;

        const controller = new AbortController();

        async function fetchDetail() {
            setLoading(true);
            setError(null);
            setBook(null);

            try {
                const result = await getBookDetail(bookId, {
                    signal: controller.signal,
                });

                setBook(result);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message || "Gagal mengambil detail buku.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchDetail();

        return () => controller.abort();
    }, [bookId]);

    return {
        book,
        loading,
        error,
    };
}

export default useBookDetail;
