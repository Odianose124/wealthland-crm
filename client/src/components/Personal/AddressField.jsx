import { MapPinned } from "lucide-react";

function AddressField({ formData, setFormData }) {
  return (
    <section className="space-y-6">

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Personal Information
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Residential Address
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          Please enter your complete residential address as it appears on
          your official documents. This information will be used for
          correspondence and property documentation.
        </p>

      </div>

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-5">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <MapPinned
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          Residential Address

        </label>

        <textarea
          rows={6}
          value={formData.personal.address}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              personal: {
                ...prev.personal,
                address: e.target.value,
              },
            }))
          }
          placeholder="House Number, Street Name, Area, City, State"
          className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 text-[16px] leading-8 transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none resize-none"
        />

        <div className="mt-4 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Enter your complete residential address.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default AddressField;