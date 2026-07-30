import Button from "../../ui/Button";

import FullNameField from "../../NextOfKin/FullNameField";
import RelationshipField from "../../NextOfKin/RelationshipField";
import PhoneField from "../../NextOfKin/PhoneField";
import EmailField from "../../NextOfKin/EmailField";
import OccupationField from "../../NextOfKin/OccupationField";
import AddressField from "../../NextOfKin/AddressField";

function NextOfKinStep({
  nextStep,
  prevStep,
  formData,
  setFormData,
}) {
  return (
    <div className="mt-12">

      <FullNameField
        formData={formData}
        setFormData={setFormData}
      />

      <RelationshipField
        formData={formData}
        setFormData={setFormData}
      />

      <PhoneField
        formData={formData}
        setFormData={setFormData}
      />

      <EmailField
        formData={formData}
        setFormData={setFormData}
      />

      <OccupationField
        formData={formData}
        setFormData={setFormData}
      />

      <AddressField
        formData={formData}
        setFormData={setFormData}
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

export default NextOfKinStep;