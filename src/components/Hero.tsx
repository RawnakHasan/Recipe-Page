type Recipe = {
  id: number;
  title: string;
  description: string;
  image: string;
  total: string;
  preparation: string;
  cooking: string;
};

const Hero = ({
  id,
  image,
  title,
  description,
  total,
  preparation,
  cooking,
}: Recipe) => {
  return (
    <div className="hero space-y-8" key={id}>
      <img className="rounded-xl" src={image} alt={`${id}`} />
      <div className="header space-y-10">
        <div className="main space-y-4">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <div className="prepTime">
          <h2 className="text-rose-800 font-bold px-4">Preparation time</h2>
          <ul className="list-disc list-inside px-4 marker:text-rose-800">
            <li className="text-stone-600">
              <strong className="font-bold">Total:</strong>
              {total}
              minutes
            </li>
            <li className="text-stone-600">
              <strong className="font-bold">Preparation:</strong>
              {preparation}
            </li>
            <li className="text-stone-600">
              <strong className="font-bold">Cooking:</strong>
              {cooking}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
export default Hero;
