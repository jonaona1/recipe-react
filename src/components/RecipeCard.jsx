import React, { useState, useRef, useEffect } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const RecipeCard = ({ recipe, toggleFavorite, isFavorite }) => {
    const [showDetails, setShowDetails] = useState(false);
    const cardRef = useRef(null);

    useEffect(() => {
        if (showDetails && cardRef.current) {
            cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }, [showDetails]);

    const handleCardClick = () => {
        setShowDetails(prev => !prev);
    };

    return (
        <div
            ref={cardRef}
            className="bg-white shadow-md rounded overflow-hidden cursor-pointer scroll-mt-24 scroll-mb-20"
            onClick={handleCardClick}
        >
            <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-48 object-cover"
            />
            <div className="p-4 flex justify-between items-center">
                <div>
                    <h3 className="font-semibold text-lg">{recipe.name}</h3>
                    <p className="text-sm text-gray-600">{recipe.cuisine}</p>
                </div>
                <button
                    type="button"
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                    className="p-2 cursor-pointer"
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(recipe);
                    }}
                >
                    {isFavorite ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
                </button>
            </div>

            {showDetails && (
                <div className="p-4 border-t border-gray-200 transition-all duration-300 ease-in-out">
                    <h4 className="font-semibold">Ingredients</h4>
                    <ul className="list-disc pl-5">
                        {recipe.ingredients.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                    <h4 className="font-semibold mt-3">Instructions</h4>
                    <ol className="list-decimal pl-5 space-y-1">
                        {recipe.instructions.map((step, index) => <li key={index}>{step}</li>)}
                    </ol>
                </div>
            )}
        </div>
    );
};

export default RecipeCard;