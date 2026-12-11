import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

export default function SingleRecipe() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  async function fetchRecipe() {
    try {
      const res = await fetch(`https://dummyjson.com/recipes/${id}`);
      const data = await res.json();
      setRecipe(data);
    } catch (error) {
      console.error('Error fetching recipe:', error);
    }
  }

  useEffect(() => {
    fetchRecipe();
  }, [id]);

  if (!recipe) return <h2>Loading...</h2>;

  return (
    <div className="single-Recipes">
      <img src={recipe.image} alt={recipe.name} />
      <h3>{recipe.name}</h3>
      <p>Cuisine: {recipe.cuisine}</p>
      <p>Prep Time: {recipe.prepTimeMinutes} mins</p>
      <p>Cook Time: {recipe.cookTimeMinutes} mins</p>
      <p>Servings: {recipe.servings}</p>
      <p>Difficulty: {recipe.difficulty}</p>
      <p>Calories: {recipe.caloriesPerServing} kcal</p>
      <p>{recipe.instructions?.[0]}</p>

      <Link to="/recipes" className="btn">
        Back to All Recipes
      </Link>
    </div>
  );
}
