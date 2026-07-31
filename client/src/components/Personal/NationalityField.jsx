import {
  Globe2,
  BadgeCheck,
} from "lucide-react";

function NationalityField({
  formData,
  setFormData,
}) {
  return (
    <section className="space-y-6">

      {/* Header */}

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Personal Information
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Nationality
        </h2>

        <p className="text-gray-500 mt-3 max-w-3xl leading-7">
          Kindly state your nationality exactly as it appears on your
          official identification documents or international passport.
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-6">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <Globe2
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          Nationality

        </label>

        <input
          type="text"
          value={formData.personal.nationality}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              personal: {
                ...prev.personal,
                nationality: e.target.value,
              },
            }))
          }
          placeholder="e.g. Nigerian"
          className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 text-[16px] transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
        />

        {/* Information */}

        <div className="mt-8 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex items-start gap-4">

          <BadgeCheck
            size={22}
            className="text-[#0F5B3A] mt-1 flex-shrink-0"
          />

          <div>

            <h4 className="font-bold text-[#0A472D]">
              Official Record
            </h4>

            <p className="text-gray-600 leading-7 mt-2">
              Your nationality should correspond with your
              government-issued identification documents. This
              information is required for proper documentation and
              customer verification.
            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Ensure this information is accurate before proceeding.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default NationalityField;