import { Link, NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container">

                <Link to="/" className="navbar-logo">
                    📚 My Library
                </Link>

                <div className="navbar-links">
                    <NavLink to="/" end>
                        Home
                    </NavLink>

                    <Link to="/#books">
                        Explore Books
                    </Link>

                    <NavLink to="/about">
                        About
                    </NavLink>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;