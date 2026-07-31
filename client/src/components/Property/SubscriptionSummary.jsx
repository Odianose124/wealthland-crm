import {
  MapPinned,
  Home,
  Ruler,
  Layers3,
  Wallet,
  CalendarClock,
  LandPlot,
} from "lucide-react";

function SubscriptionSummary({ formData }) {
  const property = formData.property;

  const totalLand =
    property.plotSize && property.plots
      ? `${parseInt(property.plotSize) * property.plots} SQM`
      : "-";

  const Item = ({ icon, label, value }) => (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0">

      <div className="flex items-center gap-3">

        <div className="w-10 h-10 rounded-xl bg-[#ECF8F2] flex items-center justify-center text-[#0F5B3A]">
          {icon}
        </div>

        <span className="text-gray-600 font-medium">
          {label}
        </span>

      </div>

      <span className="font-bold text-[#0A472D] text-right">
        {value || "-"}
      </span>

    </div>
  );

  return (
    <div className="rounded-[30px] bg-white border border-gray-200 shadow-xl overflow-hidden">

      {/* Header */}

      <div className="bg-gradient-to-r from-[#0F5B3A] to-[#0A472D] p-8">

        <span className="uppercase tracking-[0.2em] text-xs font-bold text-green-200">
          Property Overview
        </span>

        <h2 className="text-3xl font-extrabold text-white mt-3">
          Subscription Summary
        </h2>

        <p className="text-green-100 mt-3 leading-7 max-w-xl">
          Review your selected property details before
          proceeding to the next stage of your subscription.
        </p>

      </div>

      {/* Body */}

      <div className="p-8 space-y-1">

        <Item
          icon={<MapPinned size={20} />}
          label="Estate"
          value={property.estate}
        />

        <Item
          icon={<Home size={20} />}
          label="Plot Type"
          value={property.plotType}
        />

        <Item
          icon={<Ruler size={20} />}
          label="Plot Size"
          value={property.plotSize}
        />

        <Item
          icon={<Layers3 size={20} />}
          label="Number of Plots"
          value={property.plots}
        />

        <Item
          icon={<Wallet size={20} />}
          label="Payment Option"
          value={property.payment}
        />

        {property.payment === "Installment" && (
          <Item
            icon={<CalendarClock size={20} />}
            label="Installment Plan"
            value={property.paymentPlan}
          />
        )}

      </div>

      {/* Footer */}

      <div className="bg-[#F7FAF8] border-t border-gray-200 p-8">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-[#0F5B3A] text-white flex items-center justify-center">
              <LandPlot size={24} />
            </div>

            <div>

              <p className="text-gray-500 text-sm">
                Total Land Size
              </p>

              <h3 className="text-2xl font-extrabold text-[#0A472D]">
                {totalLand}
              </h3>

            </div>

          </div>

          <div className="px-5 py-3 rounded-full bg-[#0F5B3A] text-white font-bold">
            Ready
          </div>

        </div>

      </div>

    </div>
  );
}

export default SubscriptionSummary;