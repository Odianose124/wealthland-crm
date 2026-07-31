import {
  Ruler,
  CheckCircle2,
} from "lucide-react";

function PlotSizeSelector({ formData, setFormData }) {
  const sizes = [
    {
      size: "300 SQM",
      title: "Standard Plot",
      description: "Ideal for a modern family home.",
    },
    {
      size: "464 SQM",
      title: "Premium Plot",
      description: "Extra outdoor space and flexibility.",
    },
    {
      size: "500 SQM",
      title: "Executive Plot",
      description: "Suitable for luxury residential homes.",
    },
    {
      size: "600 SQM",
      title: "Luxury Plot",
      description: "Maximum space for premium developments.",
    },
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
    <section className="space-y-6">

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Land Measurement
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Choose Plot Size
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          Select the plot size that best suits your investment or
          residential development goals.
        </p>

      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        {sizes.map((item) => {

          const selected =
            formData.property.plotSize === item.size;

          return (

            <div
              key={item.size}
              onClick={() => handleSelect(item.size)}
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

                    <Ruler
                      size={28}
                      strokeWidth={2.3}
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

                <h3 className="text-3xl font-extrabold mt-8">
                  {item.size}
                </h3>

                <h4
                  className={`mt-3 text-lg font-bold ${
                    selected
                      ? "text-white"
                      : "text-[#0A472D]"
                  }`}
                >
                  {item.title}
                </h4>

                <p
                  className={`mt-4 leading-7 ${
                    selected
                      ? "text-green-100"
                      : "text-gray-600"
                  }`}
                >
                  {item.description}
                </p>

                <div
                  className={`mt-8 inline-flex rounded-full px-4 py-2 text-sm font-bold
                  ${
                    selected
                      ? "bg-white/15 text-white"
                      : "bg-[#ECF8F2] text-[#0F5B3A]"
                  }`}
                >
                  Ready for Development
                </div>

              </div>

            </div>

          );
        })}

      </div>

    </section>
  );
}

export default PlotSizeSelector;