import {
  Wallet,
  CalendarClock,
  CheckCircle2,
} from "lucide-react";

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

  const selected = formData.property.payment;

  const cardClass = (type) =>
    `group cursor-pointer rounded-[28px] border overflow-hidden transition-all duration-300
    ${
      selected === type
        ? "bg-gradient-to-br from-[#0F5B3A] to-[#0A472D] border-[#0F5B3A] text-white shadow-2xl scale-[1.02]"
        : "bg-white border-gray-200 hover:border-[#0F5B3A] hover:-translate-y-2 hover:shadow-xl"
    }`;

  return (
    <div className="space-y-6">

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Payment Details
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Choose Payment Method
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          Select how you would like to pay for your property.
          Choose outright payment or spread your payment across an
          approved installment plan.
        </p>

      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Outright */}

        <div
          onClick={() => handleSelect("Outright")}
          className={cardClass("Outright")}
        >

          <div className="p-8">

            <div className="flex justify-between items-start">

              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center
                ${
                  selected === "Outright"
                    ? "bg-white"
                    : "bg-[#ECF8F2]"
                }`}
              >

                <Wallet
                  size={34}
                  strokeWidth={2.3}
                  className="text-[#0F5B3A]"
                />

              </div>

              {selected === "Outright" && (
                <CheckCircle2
                  size={28}
                  className="text-white"
                />
              )}

            </div>

            <h3 className="text-2xl font-extrabold mt-8">
              Outright Payment
            </h3>

            <p
              className={`mt-4 leading-7 ${
                selected === "Outright"
                  ? "text-green-100"
                  : "text-gray-600"
              }`}
            >
              Make a one-time payment and secure your property
              immediately without any future payment obligations.
            </p>

            <div
              className={`mt-8 inline-flex rounded-full px-4 py-2 text-sm font-bold
              ${
                selected === "Outright"
                  ? "bg-white/15 text-white"
                  : "bg-[#ECF8F2] text-[#0F5B3A]"
              }`}
            >
              Fastest Ownership
            </div>

          </div>

        </div>

        {/* Installment */}

        <div
          onClick={() => handleSelect("Installment")}
          className={cardClass("Installment")}
        >

          <div className="p-8">

            <div className="flex justify-between items-start">

              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center
                ${
                  selected === "Installment"
                    ? "bg-white"
                    : "bg-[#ECF8F2]"
                }`}
              >

                <CalendarClock
                  size={34}
                  strokeWidth={2.3}
                  className="text-[#0F5B3A]"
                />

              </div>

              {selected === "Installment" && (
                <CheckCircle2
                  size={28}
                  className="text-white"
                />
              )}

            </div>

            <h3 className="text-2xl font-extrabold mt-8">
              Installment Payment
            </h3>

            <p
              className={`mt-4 leading-7 ${
                selected === "Installment"
                  ? "text-green-100"
                  : "text-gray-600"
              }`}
            >
              Spread your payment across an approved installment
              plan while securing your property today.
            </p>

            <div
              className={`mt-8 inline-flex rounded-full px-4 py-2 text-sm font-bold
              ${
                selected === "Installment"
                  ? "bg-white/15 text-white"
                  : "bg-[#ECF8F2] text-[#0F5B3A]"
              }`}
            >
              Flexible Payment Plan
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default PaymentSelector;