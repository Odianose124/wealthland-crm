import { PhoneCall } from "lucide-react";

function PhoneField({ formData, setFormData }) {
  return (
    <section className="space-y-6">

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Next of Kin
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Phone Number
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          Provide an active phone number for your next of kin. This
          number may be used for emergency contact or important
          communication regarding this property subscription.
        </p>

      </div>

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-5">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <PhoneCall
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          Phone Number

        </label>

        <input
          type="tel"
          value={formData.nextOfKin.phone}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              nextOfKin: {
                ...prev.nextOfKin,
                phone: e.target.value,
              },
            }))
          }
          placeholder="0801 234 5678"
          className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 text-[16px] tracking-wide transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
        />

        <div className="mt-4 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Include a valid mobile number that can be reached easily.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default PhoneField;