function PlotCounter({ formData, setFormData }) {
  const decrease = () => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        plots: Math.max(1, prev.property.plots - 1),
      },
    }));
  };

  const increase = () => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        plots: prev.property.plots + 1,
      },
    }));
  };

  return (
    <div className="mb-10">

      <label className="block mb-4 text-lg font-semibold text-green-800">
        Number of Plots
      </label>

      <div className="flex items-center justify-center gap-6">

        <button
          type="button"
          onClick={decrease}
          className="w-14 h-14 rounded-full bg-red-500 text-white text-2xl font-bold hover:bg-red-600 transition"
        >
          −
        </button>

        <div className="bg-green-50 border-2 border-green-200 rounded-2xl px-8 py-4">
          <span className="text-3xl font-bold text-green-800">
            {formData.property.plots}
          </span>
        </div>

        <button
          type="button"
          onClick={increase}
          className="w-14 h-14 rounded-full bg-green-700 text-white text-2xl font-bold hover:bg-green-800 transition"
        >
          +
        </button>

      </div>

    </div>
  );
}

export default PlotCounter;