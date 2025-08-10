import Hero from "@/components/Hero";
import Ingredients from "@/components/Ingredients";
import Instruction from "@/components/Instruction";
import Nutrition from "@/components/Nutrition";
import { recipes } from "./data/data";

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      {recipes.map((recipe, index) => (
        <div
          key={index}
          className="container p-8 m-20 w-[40rem] h-full bg-white rounded-3xl space-y-8"
        >
          <Hero
            description={recipe.description}
            id={recipe.id}
            image={recipe.image}
            preparation={recipe.prepTime.preparation}
            total={recipe.prepTime.total}
            cooking={recipe.prepTime.cooking}
            title={recipe.title}
          />
          <Ingredients ingredients={recipe.ingredients} />
          <hr className="text-stone-150" />
          {recipe.instructions.map((instruction, index) => (
            <Instruction
              key={index}
              index={index}
              title={instruction.title}
              description={instruction.description}
            />
          ))}
          <hr className="text-stone-150" />
          <Nutrition nutrition={recipe.nutrition} />
        </div>
      ))}
    </div>
  );
};
export default App;
