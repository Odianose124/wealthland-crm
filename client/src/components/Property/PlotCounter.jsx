import {
  SquareStack,
  Minus,
  Plus,
} from "lucide-react";

function PlotCounter({ formData, setFormData }) {
  const decrease = () => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        plots: Math.max(1, prev.property.plots - 1),
      },
    }));
  };

  const increase = () => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        plots: prev.property.plots + 1,
      },
    }));
  };

  const plotSize =
    parseInt(formData.property.plotSize) || 0;

  const totalLand =
    plotSize * formData.property.plots;

  return (
    <section className="space-y-6">

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Plot Quantity
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Number of Plots
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          Select how many plots you would like to
          purchase. Your total land size updates
          automatically.
        </p>

      </div>

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* Left */}

          <div className="flex items-center gap-6">

            <div className="w-18 h-18 rounded-3xl bg-[#ECF8F2] flex items-center justify-center">

              <SquareStack
                size={36}
                className="text-[#0F5B3A]"
                strokeWidth={2.2}
              />

            </div>

            <div>

              <h3 className="text-2xl font-extrabold text-[#0A472D]">
                {formData.property.plots} Plot
                {formData.property.plots > 1
                  ? "s"
                  : ""}
              </h3>

              <p className="text-gray-500 mt-1">
                Selected for Purchase
              </p>

            </div>

          </div>

          {/* Counter */}

          <div className="flex items-center gap-6">

            <button
              type="button"
              onClick={decrease}
              className="w-16 h-16 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-[#0F5B3A] hover:bg-[#ECF8F2] transition"
            >
              <Minus
                size={24}
                className="text-[#0F5B3A]"
              />
            </button>

            <div className="min-w-[120px] rounded-3xl bg-gradient-to-br from-[#0F5B3A] to-[#0A472D] text-white text-center py-6 px-8 shadow-xl">

              <h2 className="text-4xl font-extrabold">
                {formData.property.plots}
              </h2>

              <p className="text-green-100 text-sm mt-2">
                Plot
                {formData.property.plots > 1
                  ? "s"
                  : ""}
              </p>

            </div>

            <button
              type="button"
              onClick={increase}
              className="w-16 h-16 rounded-full bg-[#0F5B3A] flex items-center justify-center hover:bg-[#0A472D] transition shadow-lg"
            >
              <Plus
                size={24}
                className="text-white"
              />
            </button>

          </div>

        </div>

        {/* Summary */}

        {plotSize > 0 && (

          <div className="mt-10 bg-[#F8FBF9] border border-[#E4F2EA] rounded-3xl p-6">

            <div className="flex flex-col md:flex-row justify-between gap-6">

              <div>

                <p className="text-gray-500">
                  Plot Size
                </p>

                <h3 className="text-2xl font-bold text-[#0A472D] mt-2">
                  {plotSize} SQM
                </h3>

              </div>

              <div>

                <p className="text-gray-500">
                  Total Land Size
                </p>

                <h2 className="text-3xl font-extrabold text-[#0F5B3A] mt-2">
                  {totalLand} SQM
                </h2>

              </div>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}

export default PlotCounter;