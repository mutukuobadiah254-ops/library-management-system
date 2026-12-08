import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookDetail() {
    const { id } = useParams();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchBook() {
            setLoading(true);
            setError('');
            setImageError(false);

            try {
                const response = await fetch(`${API_URL}/books/${id}`, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error(
                        response.status === 404
                            ? 'Book not found.'
                            : 'Unable to load book details.'
                    );
                }

                const data = await response.json();
                setBook(data);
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

        fetchBook();

        return () => controller.abort();
    }, [id]);

    if (loading) {
        return <p className="status-message">Loading book details...</p>;
    }

    if (error) {
        return (
            <main className="detail-page">
                <p className="error-message">{error}</p>
                <Link to="/">Back to Library</Link>
            </main>
        );
    }

    if (!book) {
        return <p className="status-message">Book not found.</p>;
    }

    return (
        <main className="detail-page">
            <Link to="/" className="back-link">
                ← Back to Library
            </Link>

            <article className="book-detail-card">
                <div className="detail-cover">
                    {book.isbn && !imageError ? (
                        <img
                            src={`https://covers.openlibrary.org/b/isbn/${encodeURIComponent(book.isbn)}-L.jpg?default=false`}
                            alt={`Cover of ${book.title}`}
                            onError={() => setImageError(true)}
                        />
                    ) : (
                        <span>📖</span>
                    )}
                </div>

                <div className="detail-information">
                    <h1>{book.title}</h1>

                    <p><strong>Author:</strong> {book.author}</p>

                    <p>
                        <strong>Genre:</strong>{' '}
                        {book.genre?.name || 'Uncategorized'}
                    </p>

                    <p><strong>ISBN:</strong> {book.isbn}</p>

                    <p>
                        <strong>Published:</strong>{' '}
                        {book.publishedAt
                            ? new Date(book.publishedAt).toLocaleDateString()
                            : 'Not specified'}
                    </p>

                    <p><strong>Total Copies:</strong> {book.totalCopies}</p>
                </div>
            </article>
        </main>
    );
}

export default BookDetail;