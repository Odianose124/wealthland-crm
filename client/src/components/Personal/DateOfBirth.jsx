function DateOfBirth({ formData, setFormData }) {
  const handleChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        dob: value,
      },
    }));
  };

  return (
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        Date of Birth
      </label>

      <input
        type="date"
        value={formData.personal.dob}
        onChange={(e) => handleChange(e.target.value)}
        className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
      />

    </div>
  );
}

export default DateOfBirth;