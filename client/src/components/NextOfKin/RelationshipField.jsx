function RelationshipField({ formData, setFormData }) {
  const relationships = [
    "Father",
    "Mother",
    "Brother",
    "Sister",
    "Spouse",
    "Son",
    "Daughter",
    "Guardian",
    "Friend",
    "Uncle",
    "Aunt",
    "Other",
  ];

  return (
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        Relationship
      </label>

      <select
        value={formData.nextOfKin.relationship}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            nextOfKin: {
              ...prev.nextOfKin,
              relationship: e.target.value,
            },
          }))
        }
        className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
      >
        <option value="">Select Relationship</option>

        {relationships.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}

      </select>

    </div>
  );
}

export default RelationshipField;