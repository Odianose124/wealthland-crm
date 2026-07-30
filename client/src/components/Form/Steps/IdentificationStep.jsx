import Button from "../../ui/Button";

import IDTypeSelector from "../../Identification/IDTypeSelector";
import IDNumberField from "../../Identification/IDNumberField";
import PassportUpload from "../../Identification/PassportUpload";
import IDCardUpload from "../../Identification/IDCardUpload";
import UploadPreview from "../../Identification/UploadPreview";

function IdentificationStep({
  nextStep,
  prevStep,
  formData,
  setFormData,
}) {
  return (
    <div className="mt-12">

      <IDTypeSelector
        formData={formData}
        setFormData={setFormData}
      />

      <IDNumberField
        formData={formData}
        setFormData={setFormData}
      />

      <PassportUpload
        formData={formData}
        setFormData={setFormData}
      />

      <IDCardUpload
        formData={formData}
        setFormData={setFormData}
      />

      <UploadPreview
        formData={formData}
      />

      <div className="flex justify-between mt-10">

        <Button onClick={prevStep}>
          Back
        </Button>

        <Button onClick={nextStep}>
          Continue
        </Button>

      </div>

    </div>
  );
}

export default IdentificationStep;