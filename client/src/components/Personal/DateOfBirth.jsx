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
    <section className="space-y-6">

      {/* Header */}

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Personal Information
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Date of Birth
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          Select your official date of birth exactly as it appears
          on your government-issued identification or international passport.
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-5">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <CalendarDays
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          Date of Birth

        </label>

        <input
          type="date"
          value={formData.personal.dob}
          onChange={(e) =>
            handleChange(e.target.value)
          }
          className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 text-[16px] transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
        />

        <div className="mt-4 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Ensure this matches your official records.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default DateOfBirth;