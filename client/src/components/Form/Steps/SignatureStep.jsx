import Button from "../../ui/Button";

import SignaturePad from "../../Signature/SignaturePad";
import SignaturePreview from "../../Signature/SignaturePreview";

function SignatureStep({
  nextStep,
  prevStep,
  formData,
  setFormData,
}) {
  return (
    <div className="mt-12">

      <SignaturePad
        formData={formData}
        setFormData={setFormData}
      />

      <SignaturePreview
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

export default SignatureStep;