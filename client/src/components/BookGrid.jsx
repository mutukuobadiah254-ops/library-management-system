import { useEffect, useState } from 'react';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookGrid({ genreId, search, sortBy }) {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        async function fetchBooks() {
            setLoading(true);
            setError('');

            try {
                const params = new URLSearchParams();

                if (genreId) {
                    params.append('genreId', genreId);
                }

                if (search) {
                    params.append('search', search);
                }

                const response = await fetch(
                    `${API_URL}/books?${params.toString()}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error('Unable to load books. Please try again.');
                }

                const result = await response.json();

                const fetchedBooks = result.data || [];

                const sortedBooks = [...fetchedBooks].sort((a, b) => {
                    return a[sortBy].localeCompare(b[sortBy]);
                });

                setBooks(sortedBooks);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchBooks();

        return () => controller.abort();
    }, [genreId, search, sortBy]);

    if (loading) {
        return (
            <div className="book-grid">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div className="book-card skeleton-card" key={item}>
                        <div className="skeleton-cover"></div>

                        <div className="skeleton-info">
                            <div className="skeleton-line title-line"></div>
                            <div className="skeleton-line author-line"></div>
                            <div className="skeleton-line genre-line"></div>
                            <div className="skeleton-button"></div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    if (books.length === 0) {
        return <p className="status-message">No books found.</p>;
    }

    return (
        <div className="book-grid">
            {books.map((book) => (
                <BookCard key={book.id} book={book} />
            ))}
        </div>
    );
}

export default BookGrid;