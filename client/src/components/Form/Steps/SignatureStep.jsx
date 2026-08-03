import {
  FileSignature,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";


import Button from "../../ui/Button";


import SignaturePad from "../../Signature/SignaturePad";
import SignaturePreview from "../../Signature/SignaturePreview";



function SignatureStep({
  nextStep,
  prevStep,
  formData,
  setFormData,
}) {


  return (

    <section className="mt-8 space-y-6">



      {/* Header */}


      <div>


        <div
          className="
            flex
            items-center
            gap-3
          "
        >



          <div
            className="
              w-9
              h-9
              md:w-11
              md:h-11
              rounded-xl
              bg-[#ECF8F2]
              flex
              items-center
              justify-center
            "
          >

            <FileSignature
              size={20}
              className="text-[#0F5B3A]"
            />

          </div>




          <div>


            <h1
              className="
                text-xl
                md:text-2xl
                font-extrabold
                text-[#0A472D]
              "
            >

              Digital Signature

            </h1>



            <p
              className="
                text-xs
                md:text-sm
                text-gray-500
                mt-1
              "
            >

              Authorize your estate subscription application.

            </p>


          </div>



        </div>






        <p
          className="
            text-gray-500
            text-xs
            md:text-sm
            mt-3
            leading-5
          "
        >

          Add your signature below to confirm that the information
          provided is accurate and you agree to proceed with the
          estate subscription process.

        </p>



      </div>









      {/* Signature Area */}



      <div
        className="
          bg-white
          rounded-[25px]
          border
          border-gray-200
          shadow-lg
          p-3
          md:p-8
        "
      >



        <SignaturePad

          formData={formData}

          setFormData={setFormData}

        />




        <SignaturePreview

          formData={formData}

        />



      </div>









      {/* Legal Notice */}



      <div
        className="
          rounded-2xl
          bg-[#ECF8F2]
          border
          border-green-100
          p-4
          flex
          gap-3
        "
      >



        <ShieldCheck

          size={20}

          className="
            text-[#0F5B3A]
            flex-shrink-0
          "

        />




        <div>


          <h3
            className="
              font-bold
              text-[#0A472D]
              text-sm
            "
          >

            Digital Agreement Confirmation

          </h3>





          <p
            className="
              text-xs
              md:text-sm
              text-gray-600
              mt-1
              leading-5
            "
          >

            Your signature will be attached to your subscription
            record and used as confirmation of your application details.

          </p>



        </div>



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

        >

          <span
            className="
              flex
              items-center
              gap-1
            "
          >

            <ArrowLeft size={16}/>

            Back

          </span>


        </Button>







        <Button

          onClick={nextStep}

        >


          <span
            className="
              flex
              items-center
              gap-1
            "
          >

            Continue

            <ArrowRight size={16}/>

          </span>


        </Button>




      </div>






    </section>

  );

}


export default SignatureStep;