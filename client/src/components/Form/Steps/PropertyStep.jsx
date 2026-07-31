import Button from "../../ui/Button";

import EstateSelector from "../../Property/EstateSelector";
import PlotTypeSelector from "../../Property/PlotTypeSelector";
import PlotSizeSelector from "../../Property/PlotSizeSelector";
import PlotCounter from "../../Property/PlotCounter";
import PaymentSelector from "../../Property/PaymentSelector";
import InstallmentSelector from "../../Property/InstallmentSelector";
import SubscriptionSummary from "../../Property/SubscriptionSummary";

function PropertyStep({
  nextStep,
  formData,
  setFormData,
}) {
  return (
    <div className="max-w-5xl mx-auto space-y-8">

      <div className="text-center mb-8">

        <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold tracking-wider uppercase">
          Step 1 of 6
        </span>

        <h2 className="text-4xl font-extrabold text-[#0A472D] mt-5">
          Property Information
        </h2>

        <p className="text-gray-500 mt-3 max-w-xl mx-auto">
          Select your preferred estate, plot type, plot size
          and payment option before proceeding.
        </p>

      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-10 space-y-8">

        <EstateSelector
          formData={formData}
          setFormData={setFormData}
        />

        <PlotTypeSelector
          formData={formData}
          setFormData={setFormData}
        />

        <PlotSizeSelector
          formData={formData}
          setFormData={setFormData}
        />

        <PlotCounter
          formData={formData}
          setFormData={setFormData}
        />

        <PaymentSelector
          formData={formData}
          setFormData={setFormData}
        />

        <InstallmentSelector
          formData={formData}
          setFormData={setFormData}
        />

        <SubscriptionSummary
          formData={formData}
        />

        <div className="pt-6">
          <Button onClick={nextStep}>
            Continue →
          </Button>
        </div>

      </div>

    </div>
  );
}

export default PropertyStep;