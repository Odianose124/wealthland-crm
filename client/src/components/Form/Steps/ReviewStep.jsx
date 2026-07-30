import { useState } from "react";

import Button from "../../ui/Button";
import ReviewSection from "../../Review/ReviewSection";

function ReviewStep({
  nextStep,
  prevStep,
  formData,
}) {

  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="mt-12">

      <h1 className="text-3xl font-bold text-green-800 mb-8">
        Review Your Information
      </h1>


      {/* Property Information */}

      <ReviewSection title="Property Information">

        <p>
          <strong>Estate:</strong>{" "}
          {formData.property.estate || "-"}
        </p>

        <p>
          <strong>Plot Type:</strong>{" "}
          {formData.property.plotType || "-"}
        </p>

        <p>
          <strong>Plot Size:</strong>{" "}
          {formData.property.plotSize || "-"}
        </p>

        <p>
          <strong>Number of Plots:</strong>{" "}
          {formData.property.plots}
        </p>

        <p>
          <strong>Payment:</strong>{" "}
          {formData.property.payment || "-"}
        </p>

        {formData.property.payment === "Installment" && (
          <p>
            <strong>Plan:</strong>{" "}
            {formData.property.paymentPlan || "-"}
          </p>
        )}

      </ReviewSection>



      {/* Personal Information */}

      <ReviewSection title="Personal Information">

        <p>
          <strong>Name:</strong>{" "}
          {formData.personal.firstName}{" "}
          {formData.personal.surname}
        </p>

        <p>
          <strong>Gender:</strong>{" "}
          {formData.personal.gender || "-"}
        </p>

        <p>
          <strong>Date of Birth:</strong>{" "}
          {formData.personal.dob || "-"}
        </p>

        <p>
          <strong>Phone:</strong>{" "}
          {formData.personal.phone || "-"}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {formData.personal.email || "-"}
        </p>

        <p>
          <strong>Address:</strong>{" "}
          {formData.personal.address || "-"}
        </p>

      </ReviewSection>



      {/* Next Of Kin */}

      <ReviewSection title="Next Of Kin">

        <p>
          <strong>Name:</strong>{" "}
          {formData.nextOfKin.fullName || "-"}
        </p>

        <p>
          <strong>Relationship:</strong>{" "}
          {formData.nextOfKin.relationship || "-"}
        </p>

        <p>
          <strong>Phone:</strong>{" "}
          {formData.nextOfKin.phone || "-"}
        </p>

      </ReviewSection>



      {/* Identification */}

      <ReviewSection title="Identification">

        <p>
          <strong>ID Type:</strong>{" "}
          {formData.identification.idType || "-"}
        </p>

        <p>
          <strong>ID Number:</strong>{" "}
          {formData.identification.idNumber || "-"}
        </p>

      </ReviewSection>



      {/* Signature */}

      <ReviewSection title="Signature">

        {formData.signature ? (
          <img
            src={formData.signature}
            alt="Signature"
            className="h-32 border rounded-xl bg-white"
          />
        ) : (
          <p>No signature added</p>
        )}

      </ReviewSection>



      {/* Confirmation */}

      <div className="flex items-center gap-3 mb-8">

        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="w-5 h-5"
        />

        <span>
          I confirm that all information provided is correct.
        </span>

      </div>



      <div className="flex justify-between">

        <Button onClick={prevStep}>
          Back
        </Button>


        <Button
          onClick={nextStep}
          disabled={!confirmed}
        >
          Continue
        </Button>

      </div>


    </div>
  );
}

export default ReviewStep;