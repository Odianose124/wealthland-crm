function AddressField({ formData, setFormData }) {
  return (
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        Residential Address
      </label>

      <textarea
        rows={4}
        value={formData.personal.address}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            personal: {
              ...prev.personal,
              address: e.target.value,
            },
          }))
        }
        placeholder="Enter your residential address"
        className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none resize-none"
      />

    </div>
  );
}

export default AddressField;