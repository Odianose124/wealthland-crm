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
    `cursor-pointer rounded-lg border transition-all duration-300
    ${
      selected === type
        ? "border-[#0F5B3A] bg-[#0F5B3A] text-white shadow-md"
        : "border-gray-200 bg-white hover:border-[#0F5B3A]"
    }`;

  return (
    <div className="space-y-2">

      {/* Heading */}

      <div className="mb-5">

        <p className="uppercase tracking-[0.2em] text-[9px] font-semibold text-[#0F5B3A]">
          PROPERTY SELECTION
        </p>

        <div className="h-5"></div>

        <p className="text-[10px] md:text-[11px] font-bold tracking-[0.12em] uppercase text-[#0A472D]">
          Plot Type
        </p>

      </div>

      {/* Cards */}

      <div className="grid grid-cols-2 gap-2">

        {/* Residential */}

        <div
          onClick={() => handleSelect("Residential")}
          className={cardClass("Residential")}
        >
          <div className="relative flex flex-col items-center justify-center py-2 px-1.5">

            {selected === "Residential" && (
              <CheckCircle2
                size={9}
                className="absolute top-1.5 right-1.5"
              />
            )}

            <div
              className={`w-6 h-6 rounded-md flex items-center justify-center mb-1 ${
                selected === "Residential"
                  ? "bg-white"
                  : "bg-[#ECF8F2]"
              }`}
            >
              <House
                size={12}
                className="text-[#0F5B3A]"
              />
            </div>

            <h3 className="text-[8px] font-bold uppercase tracking-wide leading-none">
              Residential
            </h3>

            <p
              className={`text-[7px] mt-1 ${
                selected === "Residential"
                  ? "text-green-100"
                  : "text-gray-500"
              }`}
            >
              Home
            </p>

          </div>
        </div>

        {/* Commercial */}

        <div
          onClick={() => handleSelect("Commercial")}
          className={cardClass("Commercial")}
        >
          <div className="relative flex flex-col items-center justify-center py-2 px-1.5">

            {selected === "Commercial" && (
              <CheckCircle2
                size={9}
                className="absolute top-1.5 right-1.5"
              />
            )}

            <div
              className={`w-6 h-6 rounded-md flex items-center justify-center mb-1 ${
                selected === "Commercial"
                  ? "bg-white"
                  : "bg-[#ECF8F2]"
              }`}
            >
              <Building2
                size={12}
                className="text-[#0F5B3A]"
              />
            </div>

            <h3 className="text-[8px] font-bold uppercase tracking-wide leading-none">
              Commercial
            </h3>

            <p
              className={`text-[7px] mt-1 ${
                selected === "Commercial"
                  ? "text-green-100"
                  : "text-gray-500"
              }`}
            >
              Business
            </p>

          </div>
        </div>

      </div>

    </div>
  );
}

export default PlotTypeSelector;