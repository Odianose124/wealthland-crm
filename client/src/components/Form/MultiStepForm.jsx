import { useState } from "react";

import PropertyStep from "./Steps/PropertyStep";
import PersonalStep from "./Steps/PersonalStep";
import NextOfKinStep from "./Steps/NextOfKinStep";
import IdentificationStep from "./Steps/IdentificationStep";
import SignatureStep from "./Steps/SignatureStep";
import ReviewStep from "./Steps/ReviewStep";
import SubmitStep from "./Steps/SubmitStep";
import SuccessStep from "./Steps/SuccessStep";

function MultiStepForm() {
  const [step, setStep] = useState(1);

const [formData, setFormData] = useState({
  property: {
    estate: "",
    plotType: "",
    plotSize: "",
    plots: 1,
    payment: "",
    paymentPlan: "",
  },

  personal: {
    title: "",
    surname: "",
    firstName: "",
    otherName: "",
    gender: "",
    dob: "",
    maritalStatus: "",
    occupation: "",
    nationality: "Nigerian",
    stateOfOrigin: "",
    address: "",
    phone: "",
    email: "",
  },

  nextOfKin: {
    fullName: "",
    relationship: "",
    phone: "",
    email: "",
    address: "",
    occupation: "",
  },

  identification: {
    idType: "",
    idNumber: "",
    passport: null,
    idCard: null,
  },

  signature: null,
});

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      {/* Progress */}

      <div className="mb-8">

        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Step {step} of 8</span>
          <span>{Math.round((step / 8) * 100)}%</span>
        </div>

        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-700 transition-all duration-500"
            style={{ width: `${(step / 8) * 100}%` }}
          />
        </div>

      </div>

      {step === 1 && (
  <PropertyStep
    nextStep={nextStep}
    formData={formData}
    setFormData={setFormData}
  />
)}

{step === 2 && (
  <PersonalStep
    nextStep={nextStep}
    prevStep={prevStep}
    formData={formData}
    setFormData={setFormData}
  />
)}

{step === 3 && (
  <NextOfKinStep
    nextStep={nextStep}
    prevStep={prevStep}
    formData={formData}
    setFormData={setFormData}
  />
)}

{step === 4 && (
  <IdentificationStep
    nextStep={nextStep}
    prevStep={prevStep}
    formData={formData}
    setFormData={setFormData}
  />
)}

{step === 5 && (
  <SignatureStep
    nextStep={nextStep}
    prevStep={prevStep}
    formData={formData}
    setFormData={setFormData}
  />
)}

{step === 6 && (
  <ReviewStep
    nextStep={nextStep}
    prevStep={prevStep}
    formData={formData}
  />
)}

{step === 7 && (
  <SubmitStep
    prevStep={prevStep}
    nextStep={nextStep}
    formData={formData}
  />
)}

{step === 8 && (
  <SuccessStep
    formData={formData}
  />
)}

    </div>
  );
}

export default MultiStepForm;