import {
  BriefcaseBusiness,
} from "lucide-react";

function OccupationField({
  formData,
  setFormData,
}) {
  return (
    <section className="space-y-3">

      {/* Heading */}

      <div>

        <p className="uppercase tracking-[0.15em] text-[9px] font-semibold text-[#0F5B3A]">
          PERSONAL INFORMATION
        </p>

        <div className="h-5"></div>

        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A472D]">
          Occupation
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-xl border border-gray-200 p-3">

        <div className="relative">

          <div className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-[#ECF8F2] flex items-center justify-center">

            <BriefcaseBusiness
              size={14}
              className="text-[#0F5B3A]"
            />

          </div>

          <input
            type="text"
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
            placeholder="e.g Software Engineer"
            className="w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 py-2.5 text-[12px] font-medium text-[#0A472D] placeholder:text-gray-400 focus:border-[#0F5B3A] focus:ring-2 focus:ring-green-100 outline-none"
          />

        </div>

        {/* Footer */}

        <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-100">

          <span className="text-[8px] text-gray-500">
            Enter your current occupation.
          </span>

          <span className="text-[8px] font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default OccupationField;