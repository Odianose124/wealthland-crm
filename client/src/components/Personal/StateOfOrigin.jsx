function StateOfOrigin({ formData, setFormData }) {
  const states = [
    "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa",
    "Benue","Borno","Cross River","Delta","Ebonyi","Edo",
    "Ekiti","Enugu","FCT","Gombe","Imo","Jigawa","Kaduna",
    "Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa",
    "Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers",
    "Sokoto","Taraba","Yobe","Zamfara"
  ];

  return (
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        State of Origin
      </label>

      <select
        value={formData.personal.stateOfOrigin}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            personal: {
              ...prev.personal,
              stateOfOrigin: e.target.value,
            },
          }))
        }
        className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
      >
        <option value="">Select State</option>

        {states.map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}

      </select>

    </div>
  );
}

export default StateOfOrigin;