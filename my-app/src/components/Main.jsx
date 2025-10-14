import { useState } from "react";
import ClaudeRecipe from "./claudeRecipe";
import { FaTimes } from "react-icons/fa";
import AudioInput from "./AudioInput";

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
  }

  const addIngredientToList = (item) => {
    const trimmed = item.trim().toLowerCase();
    if (!trimmed) return;
    if (ingredientList.includes(trimmed)) {
      alert("Ingredient already exists!");
      return;
    }
    setIngredientList((prev) => [...prev, trimmed]);
  };

  const AddMyIngredients = (e) => {
    e.preventDefault();
    addIngredientToList(ingredient);
    setIngredient("");
  };

  const handleRemove = (index) => {
    const newList = ingredientList.filter((_, i) => i !== index);
    setIngredientList(newList);
  };

  const handleTranscript = (transcript) => {
    const items = transcript
      .split(/[, ]+/) // split by comma or space
      .map((i) => i.trim())
      .filter(Boolean);

    items.forEach((item) => addIngredientToList(item));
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
        <button type="submit">Add ingredient</button>
      </form>

      {/* Voice Input */}
      <div>
        <AudioInput onTranscript={handleTranscript} />
      </div>

      <h1>Ingredients on hand</h1>
      <div className="main">
        <div className="display-ingredients">
          <ul>
            {ingredientList.map((item, index) => (
              <div className="ingredient-item" key={index}>
                <li>
                  {item}{" "}
                  <button onClick={() => handleRemove(index)}>
                    <FaTimes />
                  </button>
                </li>
              </div>
            ))}
          </ul>
        </div>
      </div>

      {ingredientList.length >= 3 ? (
        <div className="container">
          <div className="recipe-generator">
            <div className="content">
              <h3>Ready for recipe?</h3>
              <p>Generate recipe from your list of ingredients.</p>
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
