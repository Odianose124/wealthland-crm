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
    <div className="mb-10">

      <label className="block mb-4 text-lg font-semibold text-green-800">
        Select Installment Plan
      </label>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        {plans.map((plan) => (
          <button
            key={plan}
            type="button"
            onClick={() => handleSelect(plan)}
            className={`rounded-2xl py-4 font-semibold transition-all duration-300 ${
              formData.property.paymentPlan === plan
                ? "bg-green-700 text-white shadow-lg"
                : "bg-white border-2 border-gray-200 hover:border-green-700 hover:text-green-700"
            }`}
          >
            {plan}
          </button>
        ))}

      </div>

    </div>
  );
}

export default InstallmentSelector;