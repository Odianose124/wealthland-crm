import Button from "../../ui/Button";

function SuccessStep({
  formData,
}) {

  const subscriptionId = `WES-${new Date()
    .toISOString()
    .slice(0, 10)
    .replaceAll("-", "")}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;


  return (
    <div className="mt-12">

      <div className="bg-green-50 border border-green-200 rounded-3xl p-10 text-center">

        <div className="text-6xl mb-6">
          🎉
        </div>


        <h1 className="text-3xl font-bold text-green-800 mb-4">
          Application Completed Successfully
        </h1>


        <p className="text-gray-600 mb-8">
          Thank you for subscribing with Wealthland Estate.
          Your application has been received.
        </p>


        <div className="bg-white rounded-2xl p-6 border border-green-200 text-left">

          <h2 className="text-xl font-bold text-green-800 mb-5">
            Subscription Details
          </h2>


          <p className="mb-3">
            <strong>Subscription ID:</strong>{" "}
            {subscriptionId}
          </p>


          <p className="mb-3">
            <strong>Applicant:</strong>{" "}
            {formData.personal.firstName}{" "}
            {formData.personal.surname}
          </p>


          <p className="mb-3">
            <strong>Estate:</strong>{" "}
            {formData.property.estate}
          </p>


          <p className="mb-3">
            <strong>Plot Size:</strong>{" "}
            {formData.property.plotSize}
          </p>


          <p>
            <strong>Payment:</strong>{" "}
            {formData.property.payment}
          </p>


        </div>


        <div className="mt-8">

          <Button>
            Download Subscription PDF
          </Button>

        </div>


      </div>

    </div>
  );
}

export default SuccessStep;