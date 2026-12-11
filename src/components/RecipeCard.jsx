
import React from 'react';
import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.name} />
      <div className="card-body">
        <h3>{recipe.name}</h3>
        <p>{recipe.mealType?.[0] || 'Meal'}</p>
        <p>Prep Time: {recipe.prepTimeMinutes} mins</p>
        <p>Difficulty: {recipe.difficulty}</p>
        <button className="dt-btn">
          <Link to={`/recipes/${recipe.id}`}>
            View Recipe
          </Link>
        </button>
      </div>
    </div>
  );
}