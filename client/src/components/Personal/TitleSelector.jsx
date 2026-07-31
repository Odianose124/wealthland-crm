import {
  Crown,
  UserRound,
  UserRoundCheck,
  Stethoscope,
  BadgeCheck,
  CheckCircle2,
} from "lucide-react";

function TitleSelector({
  formData,
  setFormData,
}) {
  const titles = [
    {
      name: "Mr",
      icon: UserRound,
      description: "Male Applicant",
    },
    {
      name: "Mrs",
      icon: UserRoundCheck,
      description: "Married Female",
    },
    {
      name: "Miss",
      icon: UserRound,
      description: "Single Female",
    },
    {
      name: "Dr",
      icon: Stethoscope,
      description: "Professional Title",
    },
    {
      name: "Chief",
      icon: Crown,
      description: "Traditional Title",
    },
  ];

  const handleSelect = (title) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        title,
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
          Select Your Title
        </h2>

        <p className="text-gray-500 mt-3 max-w-3xl leading-7">
          Choose the title that best describes you. This title will
          appear on your subscription documents and official records.
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <label className="flex items-center gap-3 text-lg font-bold text-[#0A472D] mb-8">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <BadgeCheck
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          Applicant Title

        </label>

        <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-6">

          {titles.map((item) => {

            const Icon = item.icon;

            const selected =
              formData.personal.title === item.name;

            return (

              <div
                key={item.name}
                onClick={() =>
                  handleSelect(item.name)
                }
                className={`cursor-pointer rounded-[28px] border transition-all duration-300 overflow-hidden
                ${
                  selected
                    ? "bg-gradient-to-br from-[#0F5B3A] to-[#0A472D] border-[#0F5B3A] text-white shadow-2xl scale-[1.03]"
                    : "bg-white border-gray-200 hover:border-[#0F5B3A] hover:-translate-y-1 hover:shadow-xl"
                }`}
              >

                <div className="p-6">

                  <div className="flex justify-between">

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
                        size={24}
                        className="text-white"
                      />

                    )}

                  </div>

                  <h3 className="text-2xl font-bold mt-7">
                    {item.name}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-6 ${
                      selected
                        ? "text-green-100"
                        : "text-gray-600"
                    }`}
                  >
                    {item.description}
                  </p>

                  <div
                    className={`inline-flex mt-6 rounded-full px-4 py-2 text-sm font-bold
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

        <div className="mt-8 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex items-start gap-4">

          <BadgeCheck
            size={22}
            className="text-[#0F5B3A] mt-1 flex-shrink-0"
          />

          <div>

            <h4 className="font-bold text-[#0A472D]">
              Official Records
            </h4>

            <p className="text-gray-600 leading-7 mt-2">
              Please choose the title that matches your official
              documents. This title will appear on all subscription,
              payment and allocation records.
            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">

          <p className="text-sm text-gray-500">
            Ensure your title matches your legal records.
          </p>

          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default TitleSelector;