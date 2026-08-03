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

    <section className="space-y-2">

      {/* Heading */}

      <div className="mb-6">

        <p className="uppercase tracking-[0.2em] text-[9px] font-semibold text-[#0F5B3A]">
          PLOT QUANTITY
        </p>

        <div className="h-5"></div>

        <p className="text-[10px] md:text-[11px] font-bold tracking-[0.12em] uppercase text-[#0A472D]">
          Number of Plots
        </p>

      </div>

      {/* Counter */}

      <div className="rounded-xl border border-gray-200 bg-white p-4">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="w-8 h-8 rounded-lg bg-[#ECF8F2] flex items-center justify-center">

              <SquareStack
                size={15}
                className="text-[#0F5B3A]"
              />

            </div>

            <div>

              <p className="text-[9px] uppercase tracking-wide text-gray-500">
                Plots
              </p>

              <h3 className="text-sm font-bold text-[#0A472D]">
                {formData.property.plots}
              </h3>

            </div>

          </div>

          <div className="flex items-center gap-2">

            <button
              type="button"
              onClick={decrease}
              className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-[#ECF8F2]"
            >

              <Minus
                size={14}
                className="text-[#0F5B3A]"
              />

            </button>

            <div className="w-12 h-8 rounded-lg bg-[#0F5B3A] text-white flex items-center justify-center font-bold text-sm">

              {formData.property.plots}

            </div>

            <button
              type="button"
              onClick={increase}
              className="w-8 h-8 rounded-lg bg-[#0F5B3A] flex items-center justify-center hover:bg-[#0A472D]"
            >

              <Plus
                size={14}
                className="text-white"
              />

            </button>

          </div>

        </div>

      </div>

      {/* Total */}

      {plotSize > 0 && (

        <div className="rounded-xl border border-[#E4F2EA] bg-[#F8FBF9] p-4">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-[9px] uppercase tracking-wide text-gray-500">
                Total Land Size
              </p>

              <h3 className="text-base font-bold text-[#0F5B3A] mt-1">

                {totalLand} SQM

              </h3>

            </div>

            <SquareStack
              size={20}
              className="text-[#0F5B3A]"
            />

          </div>

        </div>

      )}

    </section>

  );

}

export default PlotCounter;