import React, { createContext, useContext, useEffect, useState } from 'react';

const FavoritesContext = createContext();
const STORAGE_KEY = 'favorite-recipes';

// Read saved favorites from the browser. Start empty if nothing usable is saved.
const loadFavorites = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
};

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(loadFavorites);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
        } catch {
            // Saving can be blocked by the browser. Favorites still work until the page closes.
        }
    }, [favorites]);

    const toggleFavorite = (recipe) => {
        setFavorites((prev) => {
            if (prev.some(fav => fav.id === recipe.id)) {
                return prev.filter(fav => fav.id !== recipe.id);
            } else {
                return [...prev, recipe];
            }
        });
    };

    const isFavorite = (id) => favorites.some(fav => fav.id === id);

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => useContext(FavoritesContext);
