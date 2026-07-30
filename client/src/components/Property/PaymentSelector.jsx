function PaymentSelector({ formData, setFormData }) {
  const handleSelect = (payment) => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        payment,
        paymentPlan: "",
      },
    }));
  };

  return (
    <div className="mb-10">
      <label className="block mb-4 text-lg font-semibold text-green-800">
        Payment Option
      </label>

      <div className="grid md:grid-cols-2 gap-6">

        <div
          onClick={() => handleSelect("Outright")}
          className={`cursor-pointer rounded-3xl border-2 p-8 transition-all duration-300 ${
            formData.property.payment === "Outright"
              ? "bg-green-700 border-green-700 text-white shadow-xl"
              : "border-gray-200 hover:border-green-700 hover:shadow-lg"
          }`}
        >
          <h3 className="text-2xl font-bold">
            💰 Outright Payment
          </h3>

          <p className="mt-3 opacity-80">
            Pay the full amount immediately.
          </p>
        </div>

        <div
          onClick={() => handleSelect("Installment")}
          className={`cursor-pointer rounded-3xl border-2 p-8 transition-all duration-300 ${
            formData.property.payment === "Installment"
              ? "bg-green-700 border-green-700 text-white shadow-xl"
              : "border-gray-200 hover:border-green-700 hover:shadow-lg"
          }`}
        >
          <h3 className="text-2xl font-bold">
            📅 Installment Payment
          </h3>

          <p className="mt-3 opacity-80">
            Spread payment over an approved plan.
          </p>
        </div>

      </div>
    </div>
  );
}

export default PaymentSelector;