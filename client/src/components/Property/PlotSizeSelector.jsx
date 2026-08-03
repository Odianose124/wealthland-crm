import { CheckCircle2 } from "lucide-react";

function PlotSizeSelector({ formData, setFormData }) {
  const sizes = [
    "300 SQM",
    "464 SQM",
    "500 SQM",
    "600 SQM",
  ];

  const handleSelect = (size) => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        plotSize: size,
      },
    }));
  };

  return (
    <section className="space-y-2">

      {/* Heading */}

      <div className="mb-3">

  <p className="uppercase tracking-[0.25em] text-[9px] font-semibold text-[#0F5B3A]">
    LAND MEASUREMENT
  </p>

  <div className="h-5"></div>

  <p className="text-[10px] md:text-[11px] font-bold tracking-[0.12em] uppercase text-[#0A472D]">
  Plot Size
</p>

</div>

      {/* Plot Sizes */}

      <div className="flex gap-2 overflow-x-auto pb-1">

        {sizes.map((size) => {

          const selected =
            formData.property.plotSize === size;

          return (

            <button
              key={size}
              type="button"
              onClick={() => handleSelect(size)}
              className={`relative min-w-[75px] md:min-w-[90px] h-9 rounded-lg border text-[10px] md:text-[11px] font-semibold transition-all duration-300 flex items-center justify-center whitespace-nowrap
              ${
                selected
                  ? "bg-[#0F5B3A] border-[#0F5B3A] text-white shadow-md"
                  : "bg-white border-gray-200 text-[#0A472D] hover:border-[#0F5B3A] hover:bg-[#F8FBF9]"
              }`}
            >

              {size}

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

export default PlotSizeSelector;