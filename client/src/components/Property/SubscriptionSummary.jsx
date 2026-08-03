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
    <div className="flex items-start justify-between gap-2 py-2.5 border-b border-gray-100 last:border-0">

      {/* Left */}

      <div className="flex items-center gap-1.5 flex-shrink-0">

        <div className="w-5 h-5 rounded-md bg-[#ECF8F2] flex items-center justify-center text-[#0F5B3A] flex-shrink-0">
          {icon}
        </div>

        <span className="text-[8px] sm:text-[9px] font-semibold uppercase whitespace-nowrap text-gray-500">
          {label}
        </span>

      </div>

      {/* Right */}

      <div className="flex-1 min-w-0 text-right">

        <span className="block text-[10px] sm:text-[11px] font-bold text-[#0A472D] leading-5 break-words">
          {value || "-"}
        </span>

      </div>

    </div>
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">

      {/* Header */}

      <div className="px-4 py-4 border-b border-gray-100">

        <p className="uppercase tracking-[0.18em] text-[9px] font-semibold text-[#0F5B3A]">
          PROPERTY SUMMARY
        </p>

        <div className="h-4"></div>

        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0A472D]">
          Review Selection
        </p>

      </div>

      {/* Summary */}

      <div className="px-4 py-1">

        <Item
          icon={<MapPinned size={11} />}
          label="Estate"
          value={property.estate}
        />

        <Item
          icon={<Home size={11} />}
          label="Plot Type"
          value={property.plotType}
        />

        <Item
          icon={<Ruler size={11} />}
          label="Plot Size"
          value={property.plotSize}
        />

        <Item
          icon={<Layers3 size={11} />}
          label="Plots"
          value={property.plots}
        />

        <Item
          icon={<Wallet size={11} />}
          label="Payment"
          value={property.payment}
        />

        {property.payment === "Installment" && (
          <Item
            icon={<CalendarClock size={11} />}
            label="Plan"
            value={property.paymentPlan}
          />
        )}

        <Item
          icon={<LandPlot size={11} />}
          label="Total Land"
          value={totalLand}
        />

      </div>

    </div>
  );
}

export default SubscriptionSummary;