import {
  Building2,
  ArrowRight,
} from "lucide-react";


import Button from "../../ui/Button";


import EstateSelector from "../../Property/EstateSelector";
import PlotTypeSelector from "../../Property/PlotTypeSelector";
import PlotSizeSelector from "../../Property/PlotSizeSelector";
import PlotCounter from "../../Property/PlotCounter";
import PaymentSelector from "../../Property/PaymentSelector";
import InstallmentSelector from "../../Property/InstallmentSelector";
import SubscriptionSummary from "../../Property/SubscriptionSummary";



function PropertyStep({
  nextStep,
  formData,
  setFormData,
}) {


  return (

    <section
      className="
        mt-8
        space-y-6
      "
    >





      {/* Header */}

      <div
        className="
          flex
          items-center
          gap-3
          px-2
        "
      >



        <div
          className="
            w-11
            h-11
            md:w-12
            md:h-12
            rounded-2xl
            bg-[#ECF8F2]
            flex
            items-center
            justify-center
            flex-shrink-0
          "
        >

          <Building2
            size={24}
            className="text-[#0F5B3A]"
          />

        </div>





        <div>


          <p
            className="
              text-[#0F5B3A]
              uppercase
              tracking-[0.15em]
              text-[10px]
              md:text-xs
              font-bold
            "
          >

            Step 1 of 8

          </p>




          <h1
            className="
              text-xl
              md:text-2xl
              font-extrabold
              text-[#0A472D]
              mt-1
            "
          >

            Property Information

          </h1>




          <p
            className="
              text-gray-500
              text-sm
              mt-1
            "
          >

            Select your estate and payment preference.

          </p>


        </div>


      </div>









      {/* Form Container */}


      <div

        className="
          bg-white
          rounded-[30px]
          border
          border-gray-200
          shadow-lg
          p-4
          md:p-8
          space-y-5
          md:space-y-8
        "

      >





        <EstateSelector

          formData={formData}

          setFormData={setFormData}

        />







        <PlotTypeSelector

          formData={formData}

          setFormData={setFormData}

        />







        <PlotSizeSelector

          formData={formData}

          setFormData={setFormData}

        />







        <PlotCounter

          formData={formData}

          setFormData={setFormData}

        />







        <PaymentSelector

          formData={formData}

          setFormData={setFormData}

        />







        <InstallmentSelector

          formData={formData}

          setFormData={setFormData}

        />








        <SubscriptionSummary

          formData={formData}

        />







        {/* Continue Button */}


        <div
          className="
            pt-5
            border-t
            border-gray-100
          "
        >



          <Button

            onClick={nextStep}

          >

            <span
              className="
                flex
                items-center
                justify-center
                gap-2
              "
            >

              Continue to Personal Details


              <ArrowRight
                size={18}
              />


            </span>


          </Button>



        </div>




      </div>






    </section>

  );

}


export default PropertyStep;