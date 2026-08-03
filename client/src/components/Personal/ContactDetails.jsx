import {
  PhoneCall,
  Mail,
} from "lucide-react";

function ContactDetails({ formData, setFormData }) {
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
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
          Contact Details
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-xl border border-gray-200 p-3">

        <div className="grid grid-cols-2 gap-2">

          {/* Phone */}

          <div>

            <label className="flex items-center gap-2 mb-2">

              <div className="w-7 h-7 rounded-lg bg-[#ECF8F2] flex items-center justify-center">

                <PhoneCall
                  size={14}
                  className="text-[#0F5B3A]"
                />

              </div>

              <span className="text-[10px] font-bold text-[#0A472D]">
                Phone
              </span>

            </label>

            <input
              type="tel"
              value={formData.personal.phone}
              onChange={(e) =>
                handleChange("phone", e.target.value)
              }
              placeholder="08012345678"
              className="w-full rounded-lg border border-gray-200 bg-[#FAFBFA] px-2 py-2 text-[11px] outline-none transition focus:border-[#0F5B3A] focus:ring-2 focus:ring-green-100"
            />

            <p className="text-[9px] text-gray-500 mt-1">
              Reachable number
            </p>

          </div>

          {/* Email */}

          <div>

            <label className="flex items-center gap-2 mb-2">

              <div className="w-7 h-7 rounded-lg bg-[#ECF8F2] flex items-center justify-center">

                <Mail
                  size={14}
                  className="text-[#0F5B3A]"
                />

              </div>

              <span className="text-[10px] font-bold text-[#0A472D]">
                Email
              </span>

            </label>

            <input
              type="email"
              value={formData.personal.email}
              onChange={(e) =>
                handleChange("email", e.target.value)
              }
              placeholder="example@email.com"
              className="w-full rounded-lg border border-gray-200 bg-[#FAFBFA] px-2 py-2 text-[11px] outline-none transition focus:border-[#0F5B3A] focus:ring-2 focus:ring-green-100"
            />

            <p className="text-[9px] text-gray-500 mt-1">
              Confirmation email
            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-100">

          <span className="text-[9px] text-gray-500">
            Ensure both details are correct.
          </span>

          <span className="text-[9px] font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default ContactDetails;