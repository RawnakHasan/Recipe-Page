type NutritionProps = {
  nutrition: {
    name: string;
    value: string;
  }[];
};

const Nutrition = ({ nutrition }: NutritionProps) => {
  return (
    <>
      <h1 className="text-2xl font-bold text-brown-700 mb-2">Nutrition</h1>
      <p className="text-gray-600 mb-4">
        The table below shows nutritional values per serving without the
        additional fillings.
      </p>

      <table className="w-full border-collapse">
        <tbody>
          {nutrition.map((item, i) => (
            <tr key={i} className="border-b last:border-b-0 border-gray-200">
              <td className="py-3 text-center">{item.name}</td>
              <td className="py-3 font-bold text-brown-700 text-center">
                {item.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Nutrition;
