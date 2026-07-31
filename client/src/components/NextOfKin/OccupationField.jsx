import { BriefcaseBusiness } from "lucide-react";

function OccupationField({ formData, setFormData }) {
  return (
    <section className="space-y-6">

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Next of Kin
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Occupation
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          State the current occupation or profession of your next of kin.
          This information helps us maintain accurate customer records.
        </p>

      </div>

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-5">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <BriefcaseBusiness
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          Occupation

        </label>

        <input
          type="text"
          value={formData.nextOfKin.occupation}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              nextOfKin: {
                ...prev.nextOfKin,
                occupation: e.target.value,
              },
            }))
          }
          placeholder="e.g. Civil Engineer, Teacher, Banker, Entrepreneur"
          className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 text-[16px] transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
        />

        <div className="mt-4 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Enter the current occupation or profession.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default OccupationField;