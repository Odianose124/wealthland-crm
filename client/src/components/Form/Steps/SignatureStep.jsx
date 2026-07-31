import {
  PenLine,
  ShieldCheck,
  FileSignature,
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

    <section className="mt-12 space-y-8">





      {/* Header */}


      <div
        className="
          rounded-[35px]
          bg-gradient-to-br
          from-[#0F5B3A]
          to-[#0A472D]
          p-8
          md:p-10
          text-white
          shadow-xl
        "
      >



        <div
          className="
            flex
            items-center
            gap-4
            mb-5
          "
        >


          <div
            className="
              w-14
              h-14
              rounded-2xl
              bg-white/20
              flex
              items-center
              justify-center
            "
          >

            <FileSignature
              size={30}
            />

          </div>




          <div>


            <h1
              className="
                text-3xl
                md:text-4xl
                font-extrabold
              "
            >

              Digital Signature

            </h1>



            <p
              className="
                text-green-100
                mt-1
              "
            >

              Authorize your estate subscription application.

            </p>


          </div>


        </div>





        <p
          className="
            text-green-100
            leading-8
            max-w-3xl
          "
        >

          Add your signature below to confirm that the information
          provided in this application is accurate and that you agree
          to proceed with the estate subscription process.

        </p>



      </div>









      {/* Signature Area */}



      <div
        className="
          bg-white
          rounded-[35px]
          border
          border-gray-200
          shadow-lg
          p-6
          md:p-10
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
          rounded-3xl
          bg-[#ECF8F2]
          border
          border-green-100
          p-6
          flex
          gap-4
        "
      >



        <ShieldCheck

          size={28}

          className="
            text-[#0F5B3A]
            mt-1
          "

        />




        <div>


          <h3
            className="
              font-bold
              text-[#0A472D]
            "
          >

            Digital Agreement Confirmation

          </h3>




          <p
            className="
              text-gray-600
              mt-2
              leading-7
            "
          >

            Your digital signature will be attached to your
            subscription record and used as confirmation of
            your application details.

          </p>



        </div>



      </div>









      {/* Navigation */}



      <div
        className="
          flex
          justify-between
          gap-5
        "
      >




        <Button

          onClick={prevStep}

        >

          <span
            className="
              flex
              items-center
              gap-2
            "
          >

            <ArrowLeft
              size={18}
            />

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
              gap-2
            "
          >

            Continue


            <ArrowRight
              size={18}
            />

          </span>


        </Button>





      </div>




    </section>

  );

}


export default SignatureStep;