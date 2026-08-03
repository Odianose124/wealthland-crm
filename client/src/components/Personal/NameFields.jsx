import {
  UserRound,
  BadgeCheck,
} from "lucide-react";

function NameFields({
  formData,
  setFormData,
}) {
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
  };

  return (
    <section className="space-y-3">

      {/* Heading */}

      <div>

        <p className="uppercase tracking-[0.15em] text-[9px] font-semibold text-[#0F5B3A]">
          PERSONAL INFORMATION
        </p>

        <div className="h-5"></div>

        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A472D]">
          Full Legal Name
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-xl border border-gray-200 p-3">

        {/* Card Header */}

        <div className="flex items-center gap-2 mb-3">

          <div className="w-7 h-7 rounded-lg bg-[#ECF8F2] flex items-center justify-center">

            <UserRound
              size={14}
              className="text-[#0F5B3A]"
            />

          </div>

          <span className="text-[10px] font-bold text-[#0A472D]">
            Applicant's Name
          </span>

        </div>

        {/* Inputs */}

        <div className="grid grid-cols-3 gap-2">

          {/* Surname */}

          <div>

            <label className="block mb-1 text-[9px] font-semibold text-gray-600">
              Surname
            </label>

            <input
              type="text"
              value={formData.personal.surname}
              onChange={(e) =>
                handleChange("surname", e.target.value)
              }
              placeholder="Surname"
              className="w-full rounded-lg border border-gray-200 bg-[#FAFBFA] px-2 py-2 text-[11px] outline-none transition focus:border-[#0F5B3A] focus:ring-2 focus:ring-green-100"
            />

          </div>

          {/* First Name */}

          <div>

            <label className="block mb-1 text-[9px] font-semibold text-gray-600">
              First Name
            </label>

            <input
              type="text"
              value={formData.personal.firstName}
              onChange={(e) =>
                handleChange("firstName", e.target.value)
              }
              placeholder="First Name"
              className="w-full rounded-lg border border-gray-200 bg-[#FAFBFA] px-2 py-2 text-[11px] outline-none transition focus:border-[#0F5B3A] focus:ring-2 focus:ring-green-100"
            />

          </div>

          {/* Other Name */}

          <div>

            <label className="block mb-1 text-[9px] font-semibold text-gray-600">
              Other Name
            </label>

            <input
              type="text"
              value={formData.personal.otherName}
              onChange={(e) =>
                handleChange("otherName", e.target.value)
              }
              placeholder="Optional"
              className="w-full rounded-lg border border-gray-200 bg-[#FAFBFA] px-2 py-2 text-[11px] outline-none transition focus:border-[#0F5B3A] focus:ring-2 focus:ring-green-100"
            />

          </div>

        </div>

        {/* Information */}

        <div className="mt-3 rounded-lg bg-[#ECF8F2] border border-green-100 p-2 flex gap-2">

          <BadgeCheck
            size={13}
            className="text-[#0F5B3A] mt-0.5 flex-shrink-0"
          />

          <div>

            <h4 className="text-[10px] font-bold text-[#0A472D]">
              Important
            </h4>

            <p className="text-[9px] leading-4 text-gray-600 mt-1">
              Ensure your names exactly match the names on your
              government-issued identification documents.
            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-100">

          <span className="text-[9px] text-gray-500">
            Use your legal names.
          </span>

          <span className="text-[9px] font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default NameFields;