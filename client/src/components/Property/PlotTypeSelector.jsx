function PlotTypeSelector({ formData, setFormData }) {
  const handleSelect = (type) => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        plotType: type,
      },
    }));
  };

  return (
    <div className="mb-10">
      <label className="block mb-4 text-lg font-semibold text-green-800">
        Select Plot Type
      </label>

      <div className="grid md:grid-cols-2 gap-6">

        <div
          onClick={() => handleSelect("Residential")}
          className={`cursor-pointer rounded-3xl border-2 p-8 transition-all duration-300 ${
            formData.property.plotType === "Residential"
              ? "border-green-700 bg-green-700 text-white shadow-xl"
              : "border-gray-200 hover:border-green-700 hover:shadow-lg"
          }`}
        >
          <div className="text-5xl">🏡</div>

          <h3 className="mt-4 text-2xl font-bold">
            Residential Plot
          </h3>

          <p className="mt-2 opacity-80">
            Ideal for building your dream home.
          </p>
        </div>

        <div
          onClick={() => handleSelect("Commercial")}
          className={`cursor-pointer rounded-3xl border-2 p-8 transition-all duration-300 ${
            formData.property.plotType === "Commercial"
              ? "border-green-700 bg-green-700 text-white shadow-xl"
              : "border-gray-200 hover:border-green-700 hover:shadow-lg"
          }`}
        >
          <div className="text-5xl">🏢</div>

          <h3 className="mt-4 text-2xl font-bold">
            Commercial Plot
          </h3>

          <p className="mt-2 opacity-80">
            Perfect for offices, shops and investment.
          </p>
        </div>

      </div>
    </div>
  );
}

export default PlotTypeSelector;