function NameFields({ formData, setFormData }) {
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
  };

  return (
    <div className="mb-10">

      <label className="block mb-6 text-lg font-semibold text-green-800">
        Full Name
      </label>

      <div className="grid md:grid-cols-3 gap-6">

        <div>
          <label className="block mb-2 font-medium">
            Surname
          </label>

          <input
            type="text"
            value={formData.personal.surname}
            onChange={(e) => handleChange("surname", e.target.value)}
            placeholder="Enter Surname"
            className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            First Name
          </label>

          <input
            type="text"
            value={formData.personal.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            placeholder="Enter First Name"
            className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Other Name
          </label>

          <input
            type="text"
            value={formData.personal.otherName}
            onChange={(e) => handleChange("otherName", e.target.value)}
            placeholder="Enter Other Name"
            className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
          />
        </div>

      </div>

    </div>
  );
}

export default NameFields;