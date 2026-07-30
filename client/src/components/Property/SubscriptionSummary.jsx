function SubscriptionSummary({ formData }) {
  const property = formData.property;

  const totalLand =
    property.plotSize && property.plots
      ? `${parseInt(property.plotSize) * property.plots} SQM`
      : "-";

  return (
    <div className="mb-10 rounded-3xl border border-green-200 bg-green-50 p-6">

      <h3 className="text-2xl font-bold text-green-800 mb-6">
        Subscription Summary
      </h3>

      <div className="space-y-4">

        <div className="flex justify-between">
          <span>Estate</span>
          <span className="font-semibold">
            {property.estate || "-"}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Plot Type</span>
          <span className="font-semibold">
            {property.plotType || "-"}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Plot Size</span>
          <span className="font-semibold">
            {property.plotSize || "-"}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Number of Plots</span>
          <span className="font-semibold">
            {property.plots}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Payment Option</span>
          <span className="font-semibold">
            {property.payment || "-"}
          </span>
        </div>

        {property.payment === "Installment" && (
          <div className="flex justify-between">
            <span>Installment Plan</span>
            <span className="font-semibold">
              {property.paymentPlan || "-"}
            </span>
          </div>
        )}

        <hr />

        <div className="flex justify-between">
          <span className="font-bold text-green-800">
            Total Land Size
          </span>

          <span className="font-bold text-green-800">
            {totalLand}
          </span>
        </div>

      </div>

    </div>
  );
}

export default SubscriptionSummary;