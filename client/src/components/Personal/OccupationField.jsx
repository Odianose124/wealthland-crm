function OccupationField({ formData, setFormData }) {
  return (
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        Occupation
      </label>

      <input
        type="text"
        placeholder="Enter your occupation"
        value={formData.personal.occupation}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            personal: {
              ...prev.personal,
              occupation: e.target.value,
            },
          }))
        }
        className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
      />

    </div>
  );
}

export default OccupationField;