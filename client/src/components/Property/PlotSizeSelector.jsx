function PlotSizeSelector({ formData, setFormData }) {
  const sizes = ["300 SQM", "464 SQM", "500 SQM", "600 SQM"];

  const handleSelect = (size) => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        plotSize: size,
      },
    }));
  };

  return (
    <div className="mb-10">
      <label className="block mb-4 text-lg font-semibold text-green-800">
        Select Plot Size
      </label>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => handleSelect(size)}
            className={`rounded-2xl py-5 font-bold transition-all duration-300 ${
              formData.property.plotSize === size
                ? "bg-green-700 text-white shadow-lg"
                : "bg-white border-2 border-gray-200 hover:border-green-700 hover:text-green-700"
            }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}

export default PlotSizeSelector;