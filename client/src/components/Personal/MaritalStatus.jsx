function MaritalStatus({ formData, setFormData }) {
  const options = [
    "Single",
    "Married",
    "Divorced",
    "Widowed",
  ];

  const handleSelect = (status) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        maritalStatus: status,
      },
    }));
  };

  return (
    <div className="mb-10">

      <label className="block mb-4 text-lg font-semibold text-green-800">
        Marital Status
      </label>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        {options.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => handleSelect(status)}
            className={`rounded-2xl py-4 font-semibold transition ${
              formData.personal.maritalStatus === status
                ? "bg-green-700 text-white"
                : "border-2 border-gray-200 hover:border-green-700"
            }`}
          >
            {status}
          </button>
        ))}

      </div>

    </div>
  );
}

export default MaritalStatus;