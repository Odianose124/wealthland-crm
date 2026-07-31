import {
  ShieldCheck,
  FileCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";


import Button from "../../ui/Button";

import IDTypeSelector from "../../Identification/IDTypeSelector";
import IDNumberField from "../../Identification/IDNumberField";
import PassportUpload from "../../Identification/PassportUpload";
import IDCardUpload from "../../Identification/IDCardUpload";
import UploadPreview from "../../Identification/UploadPreview";


function IdentificationStep({
  nextStep,
  prevStep,
  formData,
  setFormData,
}) {


  return (

    <section className="mt-12 space-y-8">



      {/* Header */}


      <div className="
        rounded-[35px]
        bg-gradient-to-br
        from-[#0F5B3A]
        to-[#0A472D]
        p-8
        md:p-10
        text-white
        shadow-xl
      ">


        <div className="
          flex
          items-center
          gap-4
          mb-5
        ">


          <div className="
            w-14
            h-14
            rounded-2xl
            bg-white/20
            flex
            items-center
            justify-center
          ">

            <ShieldCheck
              size={30}
            />

          </div>


          <div>


            <h1 className="
              text-3xl
              font-extrabold
            ">

              Identification Verification

            </h1>


            <p className="
              text-green-100
              mt-1
            ">

              Upload your documents to complete your application.

            </p>


          </div>


        </div>




        <p className="
          text-green-100
          leading-8
          max-w-3xl
        ">

          Your identification documents help us verify your
          ownership record and maintain a secure estate
          subscription database.

        </p>


      </div>





      {/* Document Form */}


      <div className="
        bg-white
        rounded-[35px]
        border
        border-gray-200
        shadow-lg
        p-6
        md:p-10
      ">


        <IDTypeSelector

          formData={formData}

          setFormData={setFormData}

        />



        <IDNumberField

          formData={formData}

          setFormData={setFormData}

        />



        <PassportUpload

          formData={formData}

          setFormData={setFormData}

        />



        <IDCardUpload

          formData={formData}

          setFormData={setFormData}

        />




        {/* Preview */}


        <UploadPreview

          formData={formData}

        />



      </div>







      {/* Verification Notice */}


      <div className="
        rounded-3xl
        bg-[#ECF8F2]
        border
        border-green-100
        p-6
        flex
        gap-4
      ">


        <FileCheck
          className="text-[#0F5B3A] mt-1"
          size={26}
        />


        <div>


          <h3 className="
            font-bold
            text-[#0A472D]
          ">

            Document Verification

          </h3>



          <p className="
            text-gray-600
            mt-2
            leading-7
          ">

            Please ensure your uploaded documents are clear
            and readable. Blurry documents may delay your
            subscription approval.

          </p>


        </div>


      </div>







      {/* Navigation */}


      <div className="
        flex
        justify-between
        gap-5
      ">



        <Button
          onClick={prevStep}
        >

          <span className="
            flex
            items-center
            gap-2
          ">

            <ArrowLeft
              size={18}
            />

            Back

          </span>


        </Button>





        <Button
          onClick={nextStep}
        >

          <span className="
            flex
            items-center
            gap-2
          ">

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


export default IdentificationStep;