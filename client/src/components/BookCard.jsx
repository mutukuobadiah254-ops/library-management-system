import { useState } from 'react';
import { Link } from 'react-router-dom';

function BookCard({ book }) {
    const [imageError, setImageError] = useState(false);

    const coverUrl = book.isbn
        ? `https://covers.openlibrary.org/b/isbn/${encodeURIComponent(book.isbn)}-M.jpg?default=false`
        : null;

    return (
        <article className="book-card">
            <div className="book-cover">
                {coverUrl && !imageError ? (
                    <img
                        src={coverUrl}
                        alt={`Cover of ${book.title}`}
                        loading="lazy"
                        onError={() => setImageError(true)}
                    />
                ) : (
                    <span>📖</span>
                )}
            </div>

            <div className="book-info">
                <h3>{book.title}</h3>
                <p className="book-author">By {book.author}</p>
                <p className="book-genre">
                    {book.genre?.name || 'Uncategorized'}
                </p>
                <Link to={`/books/${book.id}`} className="details-link">
                    View Details
                </Link>
            </div>
        </article>
    );
}

export default BookCard;