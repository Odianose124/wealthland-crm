import {
  MapPinned,
  ChevronDown,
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
    <section className="space-y-3">

      {/* Heading */}

      <div>

        <p className="uppercase tracking-[0.15em] text-[9px] font-semibold text-[#0F5B3A]">
          PERSONAL INFORMATION
        </p>

        <div className="h-5"></div>

        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A472D]">
          State of Origin
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-xl border border-gray-200 p-3">

        <div className="relative">

          <div className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-[#ECF8F2] flex items-center justify-center">

            <MapPinned
              size={14}
              className="text-[#0F5B3A]"
            />

          </div>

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
            className="w-full appearance-none rounded-xl border border-gray-200 bg-white pl-12 pr-10 py-2.5 text-[12px] font-medium text-[#0A472D] focus:border-[#0F5B3A] focus:ring-2 focus:ring-green-100 outline-none"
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
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0F5B3A] pointer-events-none"
          />

        </div>

        {/* Footer */}

        <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-100">

          <span className="text-[8px] text-gray-500">
            Must match your official records.
          </span>

          <span className="text-[8px] font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default StateOfOrigin;