import Button from "../../ui/Button";

import TitleSelector from "../../Personal/TitleSelector";
import NameFields from "../../Personal/NameFields";
import GenderSelector from "../../Personal/GenderSelector";
import DateOfBirth from "../../Personal/DateOfBirth";
import MaritalStatus from "../../Personal/MaritalStatus";
import OccupationField from "../../Personal/OccupationField";
import NationalityField from "../../Personal/NationalityField";
import StateOfOrigin from "../../Personal/StateOfOrigin";
import ContactDetails from "../../Personal/ContactDetails";
import AddressField from "../../Personal/AddressField";

function PersonalStep({
  nextStep,
  prevStep,
  formData,
  setFormData,
}) {
  return (
    <div className="mt-12">

      <TitleSelector
        formData={formData}
        setFormData={setFormData}
      />

      <NameFields
        formData={formData}
        setFormData={setFormData}
      />

      <GenderSelector
        formData={formData}
        setFormData={setFormData}
      />

      <DateOfBirth
        formData={formData}
        setFormData={setFormData}
      />

      <MaritalStatus
        formData={formData}
        setFormData={setFormData}
      />

      <OccupationField
        formData={formData}
        setFormData={setFormData}
      />

      <NationalityField
        formData={formData}
        setFormData={setFormData}
      />

      <StateOfOrigin
        formData={formData}
        setFormData={setFormData}
      />

      <ContactDetails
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

export default PersonalStep;