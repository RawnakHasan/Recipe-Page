type Recipe = {
  ingredients: string[];
};

const Ingredients = ({ ingredients }: Recipe) => {
  return (
    <div className="ingredients">
      <h1>Ingredients</h1>
      <ul className="list-disc list-inside marker:text-brown-800 font-outfit text-stone-600">
        {ingredients.map((ingredient, index) => (
          <li key={index} className="text-lg">
            {ingredient}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Ingredients;
