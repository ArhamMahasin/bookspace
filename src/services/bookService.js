
const BASE_URL = "https://openlibrary.org";

export async function searchBooks(query = "fiction", options = {}) {
    const {
        page = 1,
        limit = 12,
        sort = "",
        signal,
    } = options;

    const params = new URLSearchParams({
        q: query,
        page: String(page),
        limit: String(limit),
        fields: [
            "key",
            "title",
            "author_name",
            "first_publish_year",
            "cover_i",
            "subject",
            "edition_count",
            "isbn",
        ].join(","),
    });

    if (sort) {
        params.set("sort", sort);
    }

    const response = await fetch(
        `${BASE_URL}/search.json?${params.toString()}`,
        { signal }
    );

    if (!response.ok) {
        throw new Error(
            `Gagal mengambil data buku. Status: ${response.status}`
        );
    }

    const data = await response.json();

    return {
        total: data.numFound ?? data.num_found ?? 0,
        books: (data.docs ?? []).map((book) => ({
            id: book.key,
            title: book.title || "Untitled",
            author: book.author_name?.[0] || "Unknown Author",
            authors: book.author_name || [],
            year: book.first_publish_year || "Unknown",
            coverId: book.cover_i || null,
            cover: book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : null,
            subjects: book.subject || [],
            category: book.subject?.[0] || "Uncategorized",
            editionCount: book.edition_count || 0,
            isbn: book.isbn?.[0] || null,
        })),
    };
}

export async function getBookDetail(workId, options = {}) {
    const { signal } = options;

    const cleanId = workId.startsWith("/works/")
        ? workId
        : `/works/${workId}`;

    const response = await fetch(`${BASE_URL}${cleanId}.json`, {
        signal,
    });

    if (!response.ok) {
        throw new Error("Gagal mengambil detail buku.");
    }

    const data = await response.json();

    return {
        id: data.key,
        title: data.title || "Untitled",
        description:
            typeof data.description === "string"
                ? data.description
                : data.description?.value || "No description available.",
        subjects: data.subjects || [],
        firstPublishDate: data.first_publish_date || "Unknown",
        cover: data.covers?.[0]
            ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`
            : null,
    };
}
