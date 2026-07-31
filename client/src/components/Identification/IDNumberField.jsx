import {
  CreditCard,
  ShieldCheck,
  Hash,
} from "lucide-react";

function IDNumberField({
  formData,
  setFormData,
}) {
  return (
    <section className="space-y-6">

      {/* Header */}

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Identification
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Identification Number
        </h2>

        <p className="text-gray-500 mt-3 leading-7 max-w-3xl">
          Enter the number exactly as it appears on your selected
          means of identification. This information will be used
          for customer verification and documentation.
        </p>

      </div>

      {/* Main Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-6">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <CreditCard
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          Identification Number

        </label>

        {/* Input */}

        <div className="relative">

          <Hash
            size={22}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-[#0F5B3A]"
          />

          <input
            type="text"
            value={formData.identification.idNumber}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                identification: {
                  ...prev.identification,
                  idNumber: e.target.value,
                },
              }))
            }
            placeholder="e.g. NIN, Passport or Driver's Licence Number"
            className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] pl-14 pr-6 py-5 text-[16px] transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
          />

        </div>

        {/* Security Box */}

        <div className="mt-8 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex gap-4">

          <ShieldCheck
            size={24}
            className="text-[#0F5B3A] mt-1 flex-shrink-0"
          />

          <div>

            <h4 className="font-bold text-[#0A472D]">
              Secure Verification
            </h4>

            <p className="text-gray-600 leading-7 mt-2">
              Your identification number is securely encrypted and
              used only for verification, payment processing and
              official subscription documentation.
            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Double-check the number before proceeding.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default IDNumberField;