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
    <div className="mt-12">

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

      <Button onClick={nextStep}>
        Continue
      </Button>

    </div>
  );
}

export default PropertyStep;