function IDTypeSelector({ formData, setFormData }) {
  const idTypes = [
    "National ID Card",
    "International Passport",
    "Driver's License",
    "Voter's Card",
  ];

  const handleSelect = (idType) => {
    setFormData((prev) => ({
      ...prev,
      identification: {
        ...prev.identification,
        idType,
      },
    }));
  };

  return (
    <div className="mb-10">

      <label className="block mb-4 text-lg font-semibold text-green-800">
        Select Means of Identification
      </label>

      <div className="grid md:grid-cols-2 gap-4">

        {idTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => handleSelect(type)}
            className={`rounded-2xl border-2 p-5 text-left transition-all duration-300 ${
              formData.identification.idType === type
                ? "bg-green-700 border-green-700 text-white shadow-lg"
                : "bg-white border-gray-200 hover:border-green-700"
            }`}
          >
            <span className="font-semibold">{type}</span>
          </button>
        ))}

      </div>

    </div>
  );
}

export default IDTypeSelector;