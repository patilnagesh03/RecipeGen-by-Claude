import { useState } from "react";
import ClaudeRecipe from "./claudeRecipe";
import { FaTimes } from "react-icons/fa";

// import { getRecipeFromMistral } from "../ai";

export default function Main() {
  const [ingredient, setIngredient] = useState("");
  const [ingredientList, setIngredientList] = useState([]);
  const [recipes, setRecipes] = useState("");

  async function getRecipe() {
    const res = await fetch("http://localhost:4000/api/recipe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingredients: ingredientList }),
    });

    const data = await res.json();
    setRecipes(data);
    // console.log(data.recipe);
  }

  const AddMyIngredients = (e) => {
    e.preventDefault();
    if (ingredient.trim() !== "") {
      if (ingredientList.includes(ingredient)) {
        alert("Ingredient already exist !");
        setIngredient("");
        return;
      }
      setIngredientList([...ingredientList, ingredient]);
      setIngredient("");
    } else {
      return alert("Please add ingredient first.");
    }
  };

  const handleRemove = (index) => {
    const newList = ingredientList.filter((_, i) => i !== index);
    setIngredientList(newList);
  };
  return (
    <>
      <form className="add-ingredient" onSubmit={AddMyIngredients}>
        <input
          type="text"
          placeholder="e.g. oregano"
          value={ingredient}
          name="ingredient"
          required
          onChange={(e) => setIngredient(e.target.value)}
        />
        <button>Add ingredient</button>
      </form>

      <h1>Ingredients on hand</h1>
      <div className="main">
        <div className="display-ingredients">
          <ul>
            {ingredientList.map((item, index) => {
              return (
                <div className="ingredient-item">
                  <li key={index}>
                    {item}{" "}
                    <button onClick={() => handleRemove(index)}>
                      <FaTimes />
                    </button>
                    {/* <hr></hr> */}
                  </li>
                </div>
              );
            })}
          </ul>
        </div>
      </div>
      {ingredientList.length >= 3 ? (
        <div className="container">
          <div className="recipe-generator">
            <div className="content">
              <h3>Ready for recipe?</h3>
              <p>Generate recipe from your list of ingredient.</p>
            </div>
            <div className="btn">
              <button onClick={getRecipe}>Get a recipe</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="message-box">
          <div className="suggest-generate-recipe">
            <p>
              Add at least three ingredients to cook up something delicious!
            </p>
          </div>
        </div>
      )}

      {recipes && <ClaudeRecipe recipes={recipes.recipe} />}
    </>
  );
}
