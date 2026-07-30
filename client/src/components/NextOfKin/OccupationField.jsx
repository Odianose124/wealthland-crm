function OccupationField({ formData, setFormData }) {
  return (
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        Next of Kin Occupation
      </label>

      <input
        type="text"
        value={formData.nextOfKin.occupation}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            nextOfKin: {
              ...prev.nextOfKin,
              occupation: e.target.value,
            },
          }))
        }
        placeholder="Enter Occupation"
        className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
      />

    </div>
  );
}

export default OccupationField;