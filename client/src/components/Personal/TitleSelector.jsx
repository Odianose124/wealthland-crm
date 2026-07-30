function TitleSelector({ formData, setFormData }) {
  const titles = ["Mr", "Mrs", "Miss", "Dr", "Chief"];

  const handleSelect = (title) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        title,
      },
    }));
  };

  return (
    <div className="mb-10">
      <label className="block mb-4 text-lg font-semibold text-green-800">
        Title
      </label>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {titles.map((title) => (
          <button
            key={title}
            type="button"
            onClick={() => handleSelect(title)}
            className={`rounded-2xl py-4 font-semibold transition-all duration-300 ${
              formData.personal.title === title
                ? "bg-green-700 text-white shadow-lg"
                : "bg-white border-2 border-gray-200 hover:border-green-700 hover:text-green-700"
            }`}
          >
            {title}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TitleSelector;