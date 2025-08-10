type InstructionProps = {
  title: string;
  description: string;
  index: number;
};

const Instruction = ({ title, description, index }: InstructionProps) => {
  return (
    <>
      {index === 0 && (
        <h1 className="text-2xl font-bold text-brown-800 mb-4">Instructions</h1>
      )}
      <div className="flex items-start mb-4">
        <span className="flex-shrink-0 text-lg font-bold text-brown-800 mr-6">
          {index + 1}.
        </span>
        <div>
          <p className="font-bold text-stone-600">{title}:</p>
          {description.split("\n").map((line, i) => (
            <p key={i} className="text-stone-600">
              {line}
            </p>
          ))}
        </div>
      </div>
    </>
  );
};

export default Instruction;
