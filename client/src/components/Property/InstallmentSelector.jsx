import {
  CalendarClock,
  CheckCircle2,
} from "lucide-react";

function InstallmentSelector({ formData, setFormData }) {
  if (formData.property.payment !== "Installment") {
    return null;
  }

  const plans = [
    {
      duration: "3 Months",
      description: "Short Plan",
    },
    {
      duration: "6 Months",
      description: "Standard Plan",
    },
    {
      duration: "9 Months",
      description: "Flexible Plan",
    },
    {
      duration: "12 Months",
      description: "Extended Plan",
    },
  ];

  const handleSelect = (plan) => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        paymentPlan: plan,
      },
    }));
  };

  return (
    <section className="space-y-6">

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Installment Details
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Select Payment Plan
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          Select the repayment duration that best fits your
          financial plan.
        </p>

      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        {plans.map((plan) => {

          const selected =
            formData.property.paymentPlan ===
            plan.duration;

          return (
            <div
              key={plan.duration}
              onClick={() =>
                handleSelect(plan.duration)
              }
              className={`cursor-pointer rounded-[28px] border transition-all duration-300 overflow-hidden
              ${
                selected
                  ? "bg-gradient-to-br from-[#0F5B3A] to-[#0A472D] border-[#0F5B3A] text-white shadow-2xl scale-[1.03]"
                  : "bg-white border-gray-200 hover:border-[#0F5B3A] hover:-translate-y-2 hover:shadow-xl"
              }`}
            >

              <div className="p-7">

                <div className="flex justify-between items-start">

                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center
                    ${
                      selected
                        ? "bg-white"
                        : "bg-[#ECF8F2]"
                    }`}
                  >

                    <CalendarClock
                      size={28}
                      strokeWidth={2.2}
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

                <h3 className="text-2xl font-extrabold mt-7">
                  {plan.duration}
                </h3>

                <p
                  className={`mt-3 leading-7 ${
                    selected
                      ? "text-green-100"
                      : "text-gray-600"
                  }`}
                >
                  {plan.description}
                </p>

                <div
                  className={`mt-8 inline-flex rounded-full px-4 py-2 text-sm font-bold
                  ${
                    selected
                      ? "bg-white/15 text-white"
                      : "bg-[#ECF8F2] text-[#0F5B3A]"
                  }`}
                >
                  Flexible Repayment
                </div>

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default InstallmentSelector;