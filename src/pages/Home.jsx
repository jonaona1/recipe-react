import React, { useState, useEffect, useMemo, useRef } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RecipeCard from "../components/RecipeCard";
import { useFavorites } from "../context/FavoritesContext";

const DEFAULT_URL = "https://dummyjson.com/recipes?limit=10";

function Home() {
    const [searchTerm, setSearchTerm] = useState("");
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const inputRef = useRef(null);

    const { toggleFavorite, isFavorite } = useFavorites();

    const loadRecipes = (url) => {
        setLoading(true);
        setError(false);
        fetch(url)
            .then((res) => {
                if (!res.ok) throw new Error(`Request failed: ${res.status}`);
                return res.json();
            })
            .then((data) => setRecipes(data.recipes || []))
            .catch((err) => {
                console.error("Error fetching recipes:", err);
                setRecipes([]);
                setError(true);
            })
            .finally(() => setLoading(false));
    };

    // Show some recipes when the page first opens
    useEffect(() => {
        loadRecipes(DEFAULT_URL);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        const term = searchTerm.trim();
        loadRecipes(term
            ? `https://dummyjson.com/recipes/search?q=${encodeURIComponent(term)}`
            : DEFAULT_URL);
        inputRef.current?.blur();
    };

    const sortedRecipes = useMemo(() => {
        return [...recipes].sort((a, b) => a.name.localeCompare(b.name));
    }, [recipes]);

    return (
        <div className="bg-white text-black min-h-screen pt-20 pb-16 px-4 flex flex-col items-center">
            <Header />

            <main className="w-full max-w-2xl">
                <h1 className="text-3xl font-bold mb-4 text-center">Tasty Recipes</h1>

                <form onSubmit={handleSearch} className="flex items-center gap-2 mb-6">
                    <input
                        ref={inputRef}
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search for recipes..."
                        aria-label="Search for recipes"
                        className="flex-grow min-w-0 border border-gray-300 px-4 py-2 rounded"
                    />
                    <button
                        type="submit"
                        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                    >
                        Search
                    </button>
                </form>

                {loading && <p className="text-center text-gray-500">Loading...</p>}

                <div className="grid gap-4">
                    {!loading && (sortedRecipes.length > 0 ? (
                        sortedRecipes.map((recipe) => (
                            <RecipeCard
                                key={recipe.id}
                                recipe={recipe}
                                isFavorite={isFavorite(recipe.id)}
                                toggleFavorite={toggleFavorite}
                            />
                        ))
                    ) : (
                        <p className="text-center text-gray-500">
                            {error ? "Could not load recipes. Check your connection and try again." : "No recipes found."}
                        </p>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Home;
