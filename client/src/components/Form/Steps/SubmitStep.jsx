import { useState } from "react";

import Button from "../../ui/Button";

function SubmitStep({
  prevStep,
  nextStep,
  formData,
}) {

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);


  const handleSubmit = () => {

    setLoading(true);


    // Temporary submission simulation
    // Later this will connect to backend API

    setTimeout(() => {

      console.log("SUBSCRIPTION DATA:", formData);

      setLoading(false);
nextStep();

    }, 2000);

  };


  if (submitted) {
    return (
      <div className="mt-12 text-center">

        <div className="bg-green-50 rounded-3xl p-10 border border-green-200">

          <h1 className="text-3xl font-bold text-green-800 mb-5">
            🎉 Application Submitted Successfully
          </h1>

          <p className="text-gray-600">
            Your estate subscription application has been received.
          </p>

          <p className="mt-4 font-semibold text-green-700">
            Our team will review your information and contact you shortly.
          </p>

        </div>

      </div>
    );
  }


  return (
    <div className="mt-12">

      <div className="bg-green-50 border border-green-200 rounded-3xl p-8">

        <h1 className="text-3xl font-bold text-green-800 mb-5">
          Submit Application
        </h1>


        <p className="text-gray-600 leading-relaxed">
          Please ensure all your information is correct before submitting
          your estate subscription application.
        </p>


      </div>


      <div className="flex justify-between mt-10">

        <Button onClick={prevStep}>
          Back
        </Button>


        <Button onClick={handleSubmit}>

          {loading
            ? "Submitting..."
            : "Submit Application"}

        </Button>

      </div>


    </div>
  );
}

export default SubmitStep;