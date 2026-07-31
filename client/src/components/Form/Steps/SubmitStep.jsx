import { useState } from "react";

import {
  Send,
  ShieldCheck,
  FileCheck,
  LoaderCircle,
  AlertCircle,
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



      // Main form data

      form.append(
        "data",
        JSON.stringify(formData)
      );



      // Passport upload

      if (
        formData.identification.passport
      ) {

        form.append(
          "passport",
          formData.identification.passport
        );

      }



      // ID upload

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
          data.message ||
          "Submission failed. Please try again."
        );


      }



    } catch(error) {


      console.error(
        "SUBMISSION ERROR:",
        error
      );


      alert(
        "Unable to submit application. Please check your internet connection."
      );


    } finally {


      setLoading(false);


    }


  };




  return (

    <section className="mt-12 space-y-8">



      {/* Header Card */}


      <div className="
        rounded-[35px]
        bg-gradient-to-br
        from-[#0F5B3A]
        to-[#0A472D]
        p-10
        text-white
        shadow-2xl
      ">


        <div className="
          w-16
          h-16
          rounded-2xl
          bg-white/20
          flex
          items-center
          justify-center
          mb-6
        ">

          <Send
            size={32}
          />

        </div>



        <h1 className="
          text-3xl
          md:text-4xl
          font-extrabold
        ">

          Submit Subscription Application

        </h1>



        <p className="
          mt-4
          text-green-100
          leading-8
          max-w-3xl
        ">

          You are about to complete your estate subscription.
          Please review your information carefully before
          submitting.

        </p>


      </div>





      {/* Confirmation Box */}


      <div className="
        bg-white
        rounded-[30px]
        border
        border-gray-200
        shadow-xl
        p-8
      ">



        <div className="
          grid
          md:grid-cols-3
          gap-6
        ">



          <div className="
            rounded-2xl
            bg-[#ECF8F2]
            p-6
          ">

            <FileCheck
              className="text-[#0F5B3A]"
              size={28}
            />


            <h3 className="
              mt-4
              font-bold
              text-[#0A472D]
            ">

              Documents Ready

            </h3>


            <p className="
              text-gray-600
              mt-2
            ">

              Identification documents attached.

            </p>


          </div>





          <div className="
            rounded-2xl
            bg-[#ECF8F2]
            p-6
          ">


            <ShieldCheck
              className="text-[#0F5B3A]"
              size={28}
            />


            <h3 className="
              mt-4
              font-bold
              text-[#0A472D]
            ">

              Secure Record

            </h3>


            <p className="
              text-gray-600
              mt-2
            ">

              Your information is safely stored.

            </p>


          </div>





          <div className="
            rounded-2xl
            bg-[#ECF8F2]
            p-6
          ">


            <Send
              className="text-[#0F5B3A]"
              size={28}
            />


            <h3 className="
              mt-4
              font-bold
              text-[#0A472D]
            ">

              Ready To Submit

            </h3>


            <p className="
              text-gray-600
              mt-2
            ">

              Application will be sent to Wealthland CRM.

            </p>


          </div>



        </div>






        {/* Agreement */}


        <label className="
          mt-10
          flex
          gap-4
          items-start
          cursor-pointer
        ">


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
            "

          />



          <span className="
            text-gray-600
            leading-7
          ">

            I confirm that the information provided in this
            subscription form is accurate and I agree to the
            terms and conditions of Wealthland Estate Series.

          </span>



        </label>





        {!agree && (

          <div className="
            mt-5
            flex
            items-center
            gap-3
            text-orange-600
            text-sm
          ">

            <AlertCircle
              size={18}
            />

            Please accept the declaration before submitting.

          </div>

        )}



      </div>






      {/* Buttons */}


      <div className="
        flex
        justify-between
        gap-5
      ">


        <Button
          onClick={prevStep}
          disabled={loading}
        >

          Back

        </Button>




        <Button
          onClick={handleSubmit}
          disabled={loading}
        >


          {loading ? (

            <span className="
              flex
              items-center
              gap-2
            ">

              <LoaderCircle
                className="animate-spin"
                size={20}
              />

              Submitting...

            </span>


          ) : (

            "Submit Application"

          )}



        </Button>



      </div>



    </section>

  );

}


export default SubmitStep;