function PhoneField({ formData, setFormData }) {
  return (
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        Next of Kin Phone Number
      </label>

      <input
        type="tel"
        value={formData.nextOfKin.phone}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            nextOfKin: {
              ...prev.nextOfKin,
              phone: e.target.value,
            },
          }))
        }
        placeholder="08012345678"
        className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
      />

    </div>
  );
}

export default PhoneField;