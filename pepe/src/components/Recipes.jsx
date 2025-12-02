

import React from 'react';
import { Link } from 'react-router-dom';
import './Recipes.css';


import recipeImgA from '../assets/image 53.png';
import recipeImgB from '../assets/2f2baa98-3b4b-487f-8e4b-0d9077927300.webp';
import recipeImgC from '../assets/images.jpeg';


const recipesData = [
  {
    slug: 'ovoshi-na-mangale',
    title: 'ОВОЩИ НА МАНГАЛЕ',
    img: recipeImgA
  },
  {
    slug: 'kakuy-riby-prigotovit',
    title: 'КАКУЮ РЫБУ ПРИГОТОВИТЬ НА ГРИЛЕ',
    img: recipeImgB
  },
  {
    slug: 'kakuy-riby-prigotovit-info',
    title: 'КАКУЮ РЫБУ ПРИГОТОВИТЬ НА ГРИЛЕ',
    category: 'Рыба и морепродукты',
    views: 260,
    likes: 102,
    text: 'Знаете ли вы, что на гриле получается невероятно вкусная копченая рыба?',
    img: recipeImgC
  }
];

function Recipes() {
  return (
    <section className="recipes-section">
      <div className="section-header">
        <h2>Рецепты</h2>
        <a href="#" className="show-all-link">Показать все</a>
      </div>
      
      <div className="recipes-slider">
        {recipesData.map((recipe) => (
          <Link to={`/recipe/${recipe.slug}`} className="recipe-card" key={recipe.slug}>
            <img src={recipe.img} alt={recipe.title} className="recipe-image" />
            
           
            <div className="recipe-overlay">
              {recipe.category && (
                <div className="recipe-card-info">
                  <span>{recipe.category}</span>
                  <div>👁 {recipe.views}</div>
                  <div>♡ {recipe.likes}</div>
                </div>
              )}
              <h3>{recipe.title}</h3>
              {recipe.text && <p>{recipe.text}</p>}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Recipes;