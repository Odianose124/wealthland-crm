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
    <section className="space-y-6">

      {/* Header */}

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Personal Information
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Contact Details
        </h2>

        <p className="text-gray-500 mt-3 max-w-3xl leading-7">
          Kindly provide your active phone number and email address.
          These contact details will be used for payment confirmation,
          allocation updates, receipts, documentation and future
          communication.
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Phone */}

          <div>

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
              value={formData.personal.phone}
              onChange={(e) =>
                handleChange(
                  "phone",
                  e.target.value
                )
              }
              placeholder="0801 234 5678"
              className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 text-[16px] tracking-wide transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
            />

            <p className="text-sm text-gray-500 mt-3">
              Use a reachable mobile number.
            </p>

          </div>

          {/* Email */}

          <div>

            <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-5">

              <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

                <Mail
                  size={22}
                  className="text-[#0F5B3A]"
                />

              </div>

              Email Address

            </label>

            <input
              type="email"
              value={formData.personal.email}
              onChange={(e) =>
                handleChange(
                  "email",
                  e.target.value
                )
              }
              placeholder="example@email.com"
              className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 text-[16px] transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
            />

            <p className="text-sm text-gray-500 mt-3">
              A confirmation email may be sent here.
            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Ensure your contact details are accurate before proceeding.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default ContactDetails;