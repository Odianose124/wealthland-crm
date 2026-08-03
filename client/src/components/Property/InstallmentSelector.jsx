import { CheckCircle2 } from "lucide-react";

function InstallmentSelector({ formData, setFormData }) {

  if (formData.property.payment !== "Installment") {
    return null;
  }

  const plans = [
    "3 Months",
    "6 Months",
    "9 Months",
    "12 Months",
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

    <section className="space-y-2">

      {/* Heading */}

      <div className="mb-6">

        <p className="uppercase tracking-[0.15em] text-[9px] font-semibold text-[#0F5B3A]">
          INSTALLMENT DETAILS
        </p>

        <div className="h-5"></div>

        <p className="text-[10px] md:text-[11px] font-bold tracking-[0.12em] uppercase text-[#0A472D]">
          Payment Plan
        </p>

      </div>

      {/* Plans */}

      <div className="flex gap-2 overflow-x-auto pb-1">

        {plans.map((plan) => {

          const selected =
            formData.property.paymentPlan === plan;

          return (

            <button
              key={plan}
              type="button"
              onClick={() => handleSelect(plan)}
              className={`relative min-w-[75px] md:min-w-[90px] h-9 rounded-lg border text-[10px] md:text-[11px] font-semibold transition-all duration-300 flex items-center justify-center whitespace-nowrap
              ${
                selected
                  ? "bg-[#0F5B3A] border-[#0F5B3A] text-white shadow-md"
                  : "bg-white border-gray-200 text-[#0A472D] hover:border-[#0F5B3A] hover:bg-[#F8FBF9]"
              }`}
            >

              {plan}

              {selected && (
                <CheckCircle2
                  size={11}
                  className="absolute -top-1 -right-1 bg-white rounded-full text-[#0F5B3A]"
                />
              )}

            </button>

          );

        })}

      </div>

    </section>

  );
}

export default InstallmentSelector;