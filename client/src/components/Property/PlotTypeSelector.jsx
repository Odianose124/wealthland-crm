import { House, Building2, CheckCircle2 } from "lucide-react";

function PlotTypeSelector({ formData, setFormData }) {
  const handleSelect = (type) => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        plotType: type,
      },
    }));
  };

  const selected = formData.property.plotType;

  const cardClass = (type) =>
    `group cursor-pointer rounded-[28px] border transition-all duration-300 overflow-hidden
    ${
      selected === type
        ? "border-[#0F5B3A] bg-gradient-to-br from-[#0F5B3A] to-[#0A472D] text-white shadow-2xl scale-[1.02]"
        : "border-gray-200 bg-white hover:border-[#0F5B3A] hover:shadow-xl hover:-translate-y-2"
    }`;

  return (
    <div className="space-y-6">

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Property Selection
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Select Plot Type
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          Choose the type of land that best suits your purpose.
          Whether you're building your dream home or making a
          commercial investment, we've got you covered.
        </p>

      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Residential */}

        <div
          onClick={() => handleSelect("Residential")}
          className={cardClass("Residential")}
        >
          <div className="p-8">

            <div className="flex justify-between items-start">

              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center transition
                ${
                  selected === "Residential"
                    ? "bg-white"
                    : "bg-[#ECF8F2]"
                }`}
              >
                <House
                  size={34}
                  strokeWidth={2.3}
                  className={
                    selected === "Residential"
                      ? "text-[#0F5B3A]"
                      : "text-[#0F5B3A]"
                  }
                />
              </div>

              {selected === "Residential" && (
                <CheckCircle2
                  size={28}
                  className="text-white"
                />
              )}

            </div>

            <h3 className="text-2xl font-extrabold mt-8">
              Residential Plot
            </h3>

            <p
              className={`mt-4 leading-7 ${
                selected === "Residential"
                  ? "text-green-100"
                  : "text-gray-600"
              }`}
            >
              Perfect for families looking to build modern homes in
              a secure, peaceful and rapidly developing estate.
            </p>

            <div
              className={`mt-8 inline-flex rounded-full px-4 py-2 text-sm font-bold
              ${
                selected === "Residential"
                  ? "bg-white/15 text-white"
                  : "bg-[#ECF8F2] text-[#0F5B3A]"
              }`}
            >
              Best Choice for Home Owners
            </div>

          </div>
        </div>

        {/* Commercial */}

        <div
          onClick={() => handleSelect("Commercial")}
          className={cardClass("Commercial")}
        >
          <div className="p-8">

            <div className="flex justify-between items-start">

              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center transition
                ${
                  selected === "Commercial"
                    ? "bg-white"
                    : "bg-[#ECF8F2]"
                }`}
              >
                <Building2
                  size={34}
                  strokeWidth={2.3}
                  className={
                    selected === "Commercial"
                      ? "text-[#0F5B3A]"
                      : "text-[#0F5B3A]"
                  }
                />
              </div>

              {selected === "Commercial" && (
                <CheckCircle2
                  size={28}
                  className="text-white"
                />
              )}

            </div>

            <h3 className="text-2xl font-extrabold mt-8">
              Commercial Plot
            </h3>

            <p
              className={`mt-4 leading-7 ${
                selected === "Commercial"
                  ? "text-green-100"
                  : "text-gray-600"
              }`}
            >
              Suitable for shopping complexes, office spaces,
              hotels, warehouses and high-value commercial
              investments.
            </p>

            <div
              className={`mt-8 inline-flex rounded-full px-4 py-2 text-sm font-bold
              ${
                selected === "Commercial"
                  ? "bg-white/15 text-white"
                  : "bg-[#ECF8F2] text-[#0F5B3A]"
              }`}
            >
              Best Choice for Investors
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default PlotTypeSelector;