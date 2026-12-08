import { useCallback, useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import BookGrid from '../components/BookGrid';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function HomePage() {
    const [genres, setGenres] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState('');
    const [search, setSearch] = useState('');
    const [genreError, setGenreError] = useState('');
    const [sortBy, setSortBy] = useState('title');

    useEffect(() => {
        async function fetchGenres() {
            try {
                const response = await fetch(`${API_URL}/genres`);

                if (!response.ok) {
                    throw new Error('Unable to load genres.');
                }

                const data = await response.json();
                setGenres(data);
            } catch (err) {
                setGenreError(err.message);
            }
        }

        fetchGenres();
    }, []);

    const handleSearch = useCallback((searchTerm) => {
        setSearch(searchTerm);
    }, []);

    return (
        <main className="home-page">
            <header className="page-header">
                <h1>My Library</h1>
                <p>Discover your next favourite book.</p>
            </header>

            <section className="library-controls">
                <SearchBar onSearch={handleSearch} />

                <GenreFilter
                    genres={genres}
                    selectedGenre={selectedGenre}
                    onGenreChange={setSelectedGenre}
                />

                <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                    className="genre-filter"
                >
                    <option value="title">Sort by Title</option>
                    <option value="author">Sort by Author</option>
                </select>
            </section>

            {genreError && (
                <p className="error-message">{genreError}</p>
            )}

            <section className="books-section" id="books">
                <h2>Explore Books</h2>

                <BookGrid
                    genreId={selectedGenre}
                    search={search}
                    sortBy={sortBy}

                />
            </section>
        </main>
    );
}

export default HomePage;