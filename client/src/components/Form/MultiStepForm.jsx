import { useState } from "react";

import PropertyStep from "./Steps/PropertyStep";
import PersonalStep from "./Steps/PersonalStep";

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
          <span>Step {step} of 7</span>
          <span>{Math.round((step / 7) * 100)}%</span>
        </div>

        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-700 transition-all duration-500"
            style={{ width: `${(step / 7) * 100}%` }}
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

    </div>
  );
}

export default MultiStepForm;