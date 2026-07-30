function AddressField({ formData, setFormData }) {
  return (
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        Next of Kin Residential Address
      </label>

      <textarea
        rows={4}
        value={formData.nextOfKin.address}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            nextOfKin: {
              ...prev.nextOfKin,
              address: e.target.value,
            },
          }))
        }
        placeholder="Enter Residential Address"
        className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none resize-none"
      />

    </div>
  );
}

export default AddressField;