function IDNumberField({ formData, setFormData }) {
  return (
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        Identification Number
      </label>

      <input
        type="text"
        value={formData.identification.idNumber}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            identification: {
              ...prev.identification,
              idNumber: e.target.value,
            },
          }))
        }
        placeholder="Enter your ID Number"
        className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
      />

    </div>
  );
}

export default IDNumberField;