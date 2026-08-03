import { MapPinned } from "lucide-react";

function AddressField({ formData, setFormData }) {
  return (
    <section className="space-y-3">

      {/* Heading */}

      <div>

        <p className="uppercase tracking-[0.15em] text-[9px] font-semibold text-[#0F5B3A]">
          PERSONAL INFORMATION
        </p>

        <div className="h-5"></div>

        <p className="text-[10px] md:text-[11px] font-bold tracking-[0.12em] uppercase text-[#0A472D]">
          Residential Address
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-xl border border-gray-200 p-4">

        <div className="flex items-center gap-2 mb-3">

          <div className="w-7 h-7 rounded-lg bg-[#ECF8F2] flex items-center justify-center">

            <MapPinned
              size={14}
              className="text-[#0F5B3A]"
            />

          </div>

          <span className="text-[11px] font-semibold text-[#0A472D]">
            Residential Address
          </span>

        </div>

        <textarea
          rows={3}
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
          placeholder="House No, Street, Area, City, State"
          className="
            w-full
            rounded-xl
            border
            border-gray-200
            bg-[#FAFBFA]
            px-3
            py-3
            text-[12px]
            leading-6
            outline-none
            resize-none
            transition-all
            duration-300
            focus:border-[#0F5B3A]
            focus:bg-white
            focus:ring-2
            focus:ring-green-100
          "
        />

        <div className="flex items-center justify-between mt-2">

          <span className="text-[10px] text-gray-500">
            Enter your complete address.
          </span>

          <span className="text-[10px] font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default AddressField;