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
    `cursor-pointer rounded-lg border transition-all duration-300
    ${
      selected === type
        ? "border-[#0F5B3A] bg-[#0F5B3A] text-white shadow-md"
        : "border-gray-200 bg-white hover:border-[#0F5B3A]"
    }`;

  return (
    <div className="space-y-2">

      {/* Heading */}

      <div className="mb-6">

        <p className="uppercase tracking-[0.2em] text-[9px] font-semibold text-[#0F5B3A]">
          PAYMENT DETAILS
        </p>

        <div className="h-5"></div>

        <p className="text-[10px] md:text-[11px] font-bold tracking-[0.12em] uppercase text-[#0A472D]">
          Payment Method
        </p>

      </div>

      {/* Cards */}

      <div className="grid grid-cols-2 gap-2">

        {/* Outright */}

        <div
          onClick={() => handleSelect("Outright")}
          className={cardClass("Outright")}
        >

          <div className="relative flex flex-col items-center justify-center py-2 px-1.5">

            {selected === "Outright" && (
              <CheckCircle2
                size={9}
                className="absolute top-1.5 right-1.5"
              />
            )}

            <div
              className={`w-6 h-6 rounded-md flex items-center justify-center mb-1 ${
                selected === "Outright"
                  ? "bg-white"
                  : "bg-[#ECF8F2]"
              }`}
            >
              <Wallet
                size={12}
                className="text-[#0F5B3A]"
              />
            </div>

            <h3 className="text-[8px] font-bold uppercase tracking-wide leading-none">
              Outright
            </h3>

            <p
              className={`text-[7px] mt-1 ${
                selected === "Outright"
                  ? "text-green-100"
                  : "text-gray-500"
              }`}
            >
              One Time
            </p>

          </div>

        </div>

        {/* Installment */}

        <div
          onClick={() => handleSelect("Installment")}
          className={cardClass("Installment")}
        >

          <div className="relative flex flex-col items-center justify-center py-2 px-1.5">

            {selected === "Installment" && (
              <CheckCircle2
                size={9}
                className="absolute top-1.5 right-1.5"
              />
            )}

            <div
              className={`w-6 h-6 rounded-md flex items-center justify-center mb-1 ${
                selected === "Installment"
                  ? "bg-white"
                  : "bg-[#ECF8F2]"
              }`}
            >
              <CalendarClock
                size={12}
                className="text-[#0F5B3A]"
              />
            </div>

            <h3 className="text-[8px] font-bold uppercase tracking-wide leading-none">
              Installment
            </h3>

            <p
              className={`text-[7px] mt-1 ${
                selected === "Installment"
                  ? "text-green-100"
                  : "text-gray-500"
              }`}
            >
              Flexible
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default PaymentSelector;