import {
  CreditCard,
  Globe,
  Car,
  Vote,
  BadgeCheck,
  CheckCircle2,
} from "lucide-react";

function IDTypeSelector({
  formData,
  setFormData,
}) {
  const idTypes = [
    {
      name: "National ID Card",
      icon: CreditCard,
      description: "Government-issued National Identity Card",
    },
    {
      name: "International Passport",
      icon: Globe,
      description: "Valid International Passport",
    },
    {
      name: "Driver's License",
      icon: Car,
      description: "Government-approved Driver's Licence",
    },
    {
      name: "Voter's Card",
      icon: Vote,
      description: "Permanent Voter's Card (PVC)",
    },
  ];

  const handleSelect = (idType) => {
    setFormData((prev) => ({
      ...prev,
      identification: {
        ...prev.identification,
        idType,
      },
    }));
  };

  return (
    <section className="space-y-6">

      {/* Header */}

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Identification
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Means of Identification
        </h2>

        <p className="text-gray-500 mt-3 max-w-3xl leading-7">
          Select the means of identification you intend to upload.
          The selected document will be used during customer
          verification and property documentation.
        </p>

      </div>

      {/* Main Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-8">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <BadgeCheck
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          Choose Identification Type

        </label>

        <div className="grid lg:grid-cols-2 gap-6">

          {idTypes.map((item) => {

            const Icon = item.icon;

            const selected =
              formData.identification.idType === item.name;

            return (

              <div
                key={item.name}
                onClick={() =>
                  handleSelect(item.name)
                }
                className={`cursor-pointer rounded-[28px] border transition-all duration-300 overflow-hidden
                ${
                  selected
                    ? "bg-gradient-to-br from-[#0F5B3A] to-[#0A472D] border-[#0F5B3A] text-white shadow-2xl scale-[1.02]"
                    : "bg-white border-gray-200 hover:border-[#0F5B3A] hover:-translate-y-1 hover:shadow-xl"
                }`}
              >

                <div className="p-7">

                  <div className="flex justify-between items-start">

                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center
                      ${
                        selected
                          ? "bg-white"
                          : "bg-[#ECF8F2]"
                      }`}
                    >

                      <Icon
                        size={30}
                        className="text-[#0F5B3A]"
                      />

                    </div>

                    {selected && (
                      <CheckCircle2
                        size={26}
                        className="text-white"
                      />
                    )}

                  </div>

                  <h3 className="text-xl font-bold mt-7">
                    {item.name}
                  </h3>

                  <p
                    className={`mt-3 leading-7 ${
                      selected
                        ? "text-green-100"
                        : "text-gray-600"
                    }`}
                  >
                    {item.description}
                  </p>

                  <div
                    className={`inline-flex mt-6 rounded-full px-4 py-2 text-sm font-semibold
                    ${
                      selected
                        ? "bg-white/15 text-white"
                        : "bg-[#ECF8F2] text-[#0F5B3A]"
                    }`}
                  >
                    {selected
                      ? "Selected"
                      : "Click to Select"}
                  </div>

                </div>

              </div>

            );

          })}

        </div>

        {/* Information */}

        <div className="mt-8 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex gap-4">

          <BadgeCheck
            size={22}
            className="text-[#0F5B3A] mt-1 flex-shrink-0"
          />

          <div>

            <h4 className="font-bold text-[#0A472D]">
              Accepted Documents
            </h4>

            <p className="text-gray-600 leading-7 mt-2">
              Only valid government-issued identification documents
              are accepted. Ensure the information matches the
              details supplied in this subscription form.
            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Your identification details are securely encrypted.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default IDTypeSelector;