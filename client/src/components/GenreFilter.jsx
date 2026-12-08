function GenreFilter({ genres, selectedGenre, onGenreChange }) {
    return (
        <select
            value={selectedGenre}
            onChange={(event) => onGenreChange(event.target.value)}
            className="genre-filter"
        >
            <option value="">All Genres</option>

            {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                    {genre.name}
                </option>
            ))}
        </select>
    );
}

export default GenreFilter;