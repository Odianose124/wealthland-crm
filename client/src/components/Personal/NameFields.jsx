import {
  UserRound,
  BadgeCheck,
} from "lucide-react";

function NameFields({
  formData,
  setFormData,
}) {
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
          Full Legal Name
        </h2>

        <p className="text-gray-500 mt-3 max-w-3xl leading-7">
          Enter your names exactly as they appear on your National ID,
          International Passport, Driver's Licence or any valid government
          identification.
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-8">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <UserRound
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          Applicant's Name

        </label>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Surname */}

          <div>

            <label className="block mb-3 font-semibold text-[#0A472D]">
              Surname
            </label>

            <input
              type="text"
              value={formData.personal.surname}
              onChange={(e) =>
                handleChange(
                  "surname",
                  e.target.value
                )
              }
              placeholder="Enter your surname"
              className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 text-[16px] transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
            />

          </div>

          {/* First Name */}

          <div>

            <label className="block mb-3 font-semibold text-[#0A472D]">
              First Name
            </label>

            <input
              type="text"
              value={formData.personal.firstName}
              onChange={(e) =>
                handleChange(
                  "firstName",
                  e.target.value
                )
              }
              placeholder="Enter your first name"
              className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 text-[16px] transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
            />

          </div>

          {/* Other Name */}

          <div>

            <label className="block mb-3 font-semibold text-[#0A472D]">
              Middle / Other Name
            </label>

            <input
              type="text"
              value={formData.personal.otherName}
              onChange={(e) =>
                handleChange(
                  "otherName",
                  e.target.value
                )
              }
              placeholder="Optional"
              className="w-full rounded-3xl border-2 border-gray-200 bg-[#FAFBFA] px-6 py-5 text-[16px] transition-all duration-300 focus:border-[#0F5B3A] focus:bg-white focus:ring-4 focus:ring-green-100 outline-none"
            />

          </div>

        </div>

        {/* Information Box */}

        <div className="mt-10 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex items-start gap-4">

          <BadgeCheck
            size={22}
            className="text-[#0F5B3A] mt-1 flex-shrink-0"
          />

          <div>

            <h4 className="font-bold text-[#0A472D]">
              Important
            </h4>

            <p className="text-gray-600 leading-7 mt-2">
              Your names should exactly match the names on your
              identification documents. Incorrect spelling may delay
              documentation, allocation or Certificate of Occupancy
              processing.
            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Fields marked as required should match your legal identity.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default NameFields;