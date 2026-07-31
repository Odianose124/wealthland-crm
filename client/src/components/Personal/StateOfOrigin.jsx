import {
  MapPinned,
  ChevronDown,
  BadgeCheck,
} from "lucide-react";

function StateOfOrigin({
  formData,
  setFormData,
}) {
  const states = [
    "Abia",
    "Adamawa",
    "Akwa Ibom",
    "Anambra",
    "Bauchi",
    "Bayelsa",
    "Benue",
    "Borno",
    "Cross River",
    "Delta",
    "Ebonyi",
    "Edo",
    "Ekiti",
    "Enugu",
    "FCT - Abuja",
    "Gombe",
    "Imo",
    "Jigawa",
    "Kaduna",
    "Kano",
    "Katsina",
    "Kebbi",
    "Kogi",
    "Kwara",
    "Lagos",
    "Nasarawa",
    "Niger",
    "Ogun",
    "Ondo",
    "Osun",
    "Oyo",
    "Plateau",
    "Rivers",
    "Sokoto",
    "Taraba",
    "Yobe",
    "Zamfara",
  ];

  return (
    <section className="space-y-6">

      {/* Header */}

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Personal Information
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          State of Origin
        </h2>

        <p className="text-gray-500 mt-3 max-w-3xl leading-7">
          Select your State of Origin as recorded on your official
          documents. This information is required for proper customer
          identification and documentation.
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-6">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <MapPinned
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          State of Origin

        </label>

        <div className="relative">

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
            className="w-full appearance-none rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 pr-16 text-[16px] transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
          >

            <option value="">
              Select State of Origin
            </option>

            {states.map((state) => (

              <option
                key={state}
                value={state}
              >
                {state}
              </option>

            ))}

          </select>

          <ChevronDown
            size={24}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-[#0F5B3A] pointer-events-none"
          />

        </div>

        {/* Information */}

        <div className="mt-8 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex items-start gap-4">

          <BadgeCheck
            size={22}
            className="text-[#0F5B3A] mt-1 flex-shrink-0"
          />

          <div>

            <h4 className="font-bold text-[#0A472D]">
              Official Information
            </h4>

            <p className="text-gray-600 leading-7 mt-2">
              Please select the correct State of Origin. This
              information should correspond with your official
              government-issued documents.
            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Ensure your selection is accurate before continuing.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default StateOfOrigin;