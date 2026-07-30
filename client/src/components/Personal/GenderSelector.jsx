function GenderSelector({ formData, setFormData }) {
  const genders = ["Male", "Female"];

  const handleSelect = (gender) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        gender,
      },
    }));
  };

  return (
    <div className="mb-10">

      <label className="block mb-4 text-lg font-semibold text-green-800">
        Gender
      </label>

      <div className="grid grid-cols-2 gap-6">

        {genders.map((gender) => (
          <button
            key={gender}
            type="button"
            onClick={() => handleSelect(gender)}
            className={`rounded-2xl py-5 font-semibold transition-all duration-300 ${
              formData.personal.gender === gender
                ? "bg-green-700 text-white shadow-lg"
                : "bg-white border-2 border-gray-200 hover:border-green-700 hover:text-green-700"
            }`}
          >
            {gender}
          </button>
        ))}

      </div>

    </div>
  );
}

export default GenderSelector;