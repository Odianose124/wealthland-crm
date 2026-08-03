import {
  CalendarDays,
} from "lucide-react";

function DateOfBirth({
  formData,
  setFormData,
}) {

  const handleChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        dob: value,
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
          Date of Birth
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-xl border border-gray-200 p-3">

        <label className="flex items-center gap-2 mb-2">

          <div className="w-7 h-7 rounded-lg bg-[#ECF8F2] flex items-center justify-center">

            <CalendarDays
              size={14}
              className="text-[#0F5B3A]"
            />

          </div>

          <span className="text-[10px] font-bold text-[#0A472D]">
            Date of Birth
          </span>

        </label>

        <input
          type="date"
          value={formData.personal.dob}
          onChange={(e) =>
            handleChange(e.target.value)
          }
          className="
            w-full
            rounded-lg
            border
            border-gray-200
            bg-[#FAFBFA]
            px-3
            py-2
            text-[11px]
            outline-none
            transition
            duration-300
            focus:border-[#0F5B3A]
            focus:bg-white
            focus:ring-2
            focus:ring-green-100
          "
        />

        {/* Footer */}

        <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-100">

          <span className="text-[9px] text-gray-500">
            Must match your official records.
          </span>

          <span className="text-[9px] font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default DateOfBirth;