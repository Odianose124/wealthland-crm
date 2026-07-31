import { useState } from "react";

import Button from "../../ui/Button";


function SubmitStep({
  prevStep,
  nextStep,
  formData,
}) {


  const [loading, setLoading] = useState(false);



  const handleSubmit = async () => {

    try {

      setLoading(true);



      const form = new FormData();



      // Send all form information
      form.append(
        "data",
        JSON.stringify(formData)
      );



      // Send passport file

      if (
        formData.identification.passport
      ) {

        form.append(
          "passport",
          formData.identification.passport
        );

      }



      // Send ID card file

      if (
        formData.identification.idCard
      ) {

        form.append(
          "idCard",
          formData.identification.idCard
        );

      }



      const response = await fetch(
        "http://localhost:5000/api/subscribers",
        {

          method: "POST",

          body: form,

        }
      );



      const data =
        await response.json();



      if (data.success) {


        console.log(
          "SUBSCRIPTION SAVED:",
          data
        );


        nextStep();



      } else {


        alert(
          "Submission failed. Please try again."
        );


      }



    } catch (error) {


      console.error(
        "SUBMISSION ERROR:",
        error
      );


      alert(
        "Unable to submit application. Check your server connection."
      );



    } finally {


      setLoading(false);


    }


  };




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