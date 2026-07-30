import EstateCard from "../Form/EstateCard";
import estates from "../../data/estates";

function EstateSelector({ formData, setFormData }) {
  const handleSelect = (estateName) => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        estate: estateName,
      },
    }));
  };

  return (
    <div className="mb-10">
      <label className="block mb-4 text-lg font-semibold text-green-800">
        Select Estate
      </label>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {estates.map((estate) => (
          <EstateCard
            key={estate.id}
            estate={estate}
            selected={formData.property.estate === estate.name}
            onClick={() => handleSelect(estate.name)}
          />
        ))}
      </div>
    </div>
  );
}

export default EstateSelector;