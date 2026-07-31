import {
  Users,
  ChevronDown,
} from "lucide-react";

function RelationshipField({
  formData,
  setFormData,
}) {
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
    <section className="space-y-6">

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Next of Kin
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Relationship
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          Specify how your next of kin is related to you.
          This helps us maintain accurate records and
          identify the appropriate contact when necessary.
        </p>

      </div>

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-5">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <Users
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          Relationship

        </label>

        <div className="relative">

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
            className="w-full appearance-none rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 pr-16 text-[16px] transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
          >
            <option value="">
              Select Relationship
            </option>

            {relationships.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}

          </select>

          <ChevronDown
            size={24}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-[#0F5B3A] pointer-events-none"
          />

        </div>

        <div className="mt-4 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Select the relationship that best describes your next of kin.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default RelationshipField;