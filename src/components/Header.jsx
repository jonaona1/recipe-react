import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => (
    <header className="bg-black text-white w-full fixed top-0 z-10 py-4 px-4 sm:px-6">
        <div className="flex justify-between items-center gap-3">
            <h1 className="text-base sm:text-xl font-bold whitespace-nowrap">🍽 Tasty Recipes</h1>
            <nav className="flex gap-3 sm:gap-6 text-sm sm:text-base whitespace-nowrap">
                <Link to="/" className="hover:underline">Home</Link>
                <Link to="/recipes" className="hover:underline">Recipes</Link>
                <Link to="/favorites" className="hover:underline">Favorites</Link>
            </nav>
        </div>
    </header>
);

export default Header;