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

    <section className="mt-8 space-y-6">



      {/* Header */}


      <div className="mb-4">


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

            <ShieldCheck
              size={18}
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

              Identification Verification

            </h1>



            <p
              className="
                text-gray-500
                text-xs
                md:text-sm
                mt-1
              "
            >

              Upload your identification documents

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

          Provide valid identification details for verification.

        </p>


      </div>









      {/* Form Container */}


      <div
        className="
          bg-white
          rounded-[25px]
          border
          border-gray-200
          shadow-lg
          p-3
          md:p-8
          space-y-5
        "
      >




        <IDTypeSelector

          formData={formData}

          setFormData={setFormData}

        />







        <IDNumberField

          formData={formData}

          setFormData={setFormData}

        />








        {/* Upload Section */}


        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-4
          "
        >



          <PassportUpload

            formData={formData}

            setFormData={setFormData}

          />




          <IDCardUpload

            formData={formData}

            setFormData={setFormData}

          />



        </div>








        <UploadPreview

          formData={formData}

        />



      </div>









      {/* Verification Notice */}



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


        <FileCheck

          size={20}

          className="
            text-[#0F5B3A]
            flex-shrink-0
          "

        />




        <p
          className="
            text-xs
            md:text-sm
            text-gray-600
            leading-5
          "
        >

          Ensure your documents are clear and readable before submission.

        </p>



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


export default IdentificationStep;