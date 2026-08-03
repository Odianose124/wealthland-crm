import { useState } from "react";

import {
  Send,
  ShieldCheck,
  FileCheck,
  LoaderCircle,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

import Button from "../../ui/Button";


function SubmitStep({
  prevStep,
  nextStep,
  formData,
}) {


  const [loading, setLoading] = useState(false);

  const [agree, setAgree] = useState(false);





  const handleSubmit = async () => {


    if (!agree) {

      alert(
        "Please accept the declaration before submitting."
      );

      return;

    }



    try {


      setLoading(true);



      const form = new FormData();



      form.append(
        "data",
        JSON.stringify(formData)
      );





      if (
        formData.identification.passport
      ) {

        form.append(
          "passport",
          formData.identification.passport
        );

      }





      if (
        formData.identification.idCard
      ) {

        form.append(
          "idCard",
          formData.identification.idCard
        );

      }





      const response = await fetch(

        `${import.meta.env.VITE_API_URL}/subscribers`,

        {
          method:"POST",
          body:form,
        }

      );





      const data =
        await response.json();





      if(data.success){


        console.log(
          "SUBSCRIPTION SAVED:",
          data
        );


        nextStep();


      }else{


        alert(
          data.message ||
          "Submission failed. Please try again."
        );


      }





    }catch(error){


      console.error(
        "SUBMISSION ERROR:",
        error
      );


      alert(
        "Unable to submit application. Please check your internet connection."
      );


    }finally{


      setLoading(false);


    }



  };






  return (


    <section className="mt-8 space-y-6">







      {/* Header */}


      <div className="space-y-3">


        <div className="flex items-center gap-3">


          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-[#ECF8F2]
              flex
              items-center
              justify-center
            "
          >

            <Send
              size={24}
              className="text-[#0F5B3A]"
            />

          </div>





          <div>


            <h1
              className="
                text-xl
                md:text-3xl
                font-extrabold
                text-[#0A472D]
              "
            >

              Submit Subscription Application

            </h1>



            <p
              className="
                text-gray-500
                text-sm
              "
            >

              Complete your estate subscription process.

            </p>



          </div>


        </div>






        <p
          className="
            text-gray-600
            text-sm
            md:text-base
            leading-6
            max-w-3xl
          "
        >

          Review your application confirmation below.
          Once submitted, your information will be processed
          by the Wealthland Estate team.

        </p>


      </div>









      {/* Submission Summary */}


      <div
        className="
          bg-white
          rounded-[30px]
          border
          border-gray-200
          shadow-lg
          p-4
          md:p-8
        "
      >




        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-4
          "
        >






          {/* Documents */}


          <div
            className="
              rounded-2xl
              bg-[#ECF8F2]
              p-5
            "
          >


            <FileCheck
              size={26}
              className="text-[#0F5B3A]"
            />


            <h3
              className="
                mt-3
                font-bold
                text-[#0A472D]
                text-sm
                md:text-base
              "
            >

              Documents Ready

            </h3>



            <p
              className="
                text-gray-600
                text-sm
                mt-2
                leading-5
              "
            >

              Identification documents attached.

            </p>


          </div>









          {/* Security */}


          <div
            className="
              rounded-2xl
              bg-[#ECF8F2]
              p-5
            "
          >


            <ShieldCheck
              size={26}
              className="text-[#0F5B3A]"
            />


            <h3
              className="
                mt-3
                font-bold
                text-[#0A472D]
                text-sm
                md:text-base
              "
            >

              Secure Record

            </h3>



            <p
              className="
                text-gray-600
                text-sm
                mt-2
                leading-5
              "
            >

              Your information is safely stored.

            </p>


          </div>









          {/* Submit */}


          <div
            className="
              rounded-2xl
              bg-[#ECF8F2]
              p-5
            "
          >


            <Send
              size={26}
              className="text-[#0F5B3A]"
            />


            <h3
              className="
                mt-3
                font-bold
                text-[#0A472D]
                text-sm
                md:text-base
              "
            >

              Ready To Submit

            </h3>



            <p
              className="
                text-gray-600
                text-sm
                mt-2
                leading-5
              "
            >

              Application will be sent to Wealthland CRM.

            </p>


          </div>





        </div>









        {/* Declaration */}


        <label
          className="
            mt-8
            flex
            gap-3
            items-start
            cursor-pointer
          "
        >


          <input

            type="checkbox"

            checked={agree}

            onChange={(e)=>
              setAgree(e.target.checked)
            }


            className="
              mt-1
              w-5
              h-5
              accent-[#0F5B3A]
              flex-shrink-0
            "

          />





          <span
            className="
              text-gray-600
              text-sm
              leading-6
            "
          >

            I confirm that the information provided in this
            subscription form is accurate and I agree to the
            terms and conditions of Wealthland Estate Series.

          </span>



        </label>









        {!agree && (

          <div
            className="
              mt-4
              flex
              items-center
              gap-2
              text-orange-600
              text-sm
            "
          >


            <AlertCircle
              size={18}
            />


            Please accept the declaration before submitting.


          </div>


        )}





      </div>









      {/* Navigation */}


      <div
        className="
          flex
          justify-between
          gap-3
        "
      >



        <Button
          onClick={prevStep}
          disabled={loading}
        >

          <span
            className="
              flex
              items-center
              gap-2
            "
          >

            <ArrowLeft
              size={16}
            />

            Back

          </span>


        </Button>







        <Button

          onClick={handleSubmit}

          disabled={loading}

        >



          {
            loading ? (

              <span
                className="
                  flex
                  items-center
                  gap-2
                "
              >

                <LoaderCircle
                  size={18}
                  className="animate-spin"
                />

                Submitting...

              </span>


            ) : (

              "Submit Application"

            )
          }



        </Button>




      </div>






    </section>


  );

}


export default SubmitStep;