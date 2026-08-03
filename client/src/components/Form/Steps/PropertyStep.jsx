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
        space-y-8
      "
    >




      {/* Header */}


      <div

        className="
          rounded-[35px]
          bg-gradient-to-br
          from-[#0F5B3A]
          to-[#0A472D]
          p-6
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
              w-12
              h-12
              md:w-14
              md:h-14
              rounded-2xl
              bg-white/20
              flex
              items-center
              justify-center
            "
          >

            <Building2
              size={26}
              className="md:w-8 md:h-8"
            />

          </div>




          <div>


            <p
              className="
                text-green-200
                uppercase
                tracking-[0.2em]
                text-xs
                font-bold
              "
            >

              Step 1 of 8

            </p>



            <h1
              className="
                text-2xl
                md:text-4xl
                font-extrabold
                mt-1
              "
            >

              Property Information

            </h1>


            <p
              className="
                text-green-100
                text-sm
                mt-1
              "
            >

              Choose your preferred estate and payment plan.

            </p>


          </div>



        </div>





        <p
          className="
            text-green-100
            leading-6
            md:leading-8
            text-sm
            md:text-base
            max-w-3xl
          "
        >

          Select your estate, plot category, plot size and
          payment option to begin your Wealthland Estate
          ownership journey.

        </p>



      </div>








      {/* Form Container */}


      <div

        className="
          bg-white
          rounded-[35px]
          border
          border-gray-200
          shadow-lg
          p-4
          md:p-10
          space-y-5
          md:space-y-8
        "

      >





        {/* Estate */}


        <EstateSelector

          formData={formData}

          setFormData={setFormData}

        />






        {/* Plot Type */}


        <PlotTypeSelector

          formData={formData}

          setFormData={setFormData}

        />






        {/* Plot Size */}


        <PlotSizeSelector

          formData={formData}

          setFormData={setFormData}

        />







        {/* Plot Quantity */}


        <PlotCounter

          formData={formData}

          setFormData={setFormData}

        />







        {/* Payment */}


        <PaymentSelector

          formData={formData}

          setFormData={setFormData}

        />







        {/* Installment */}


        <InstallmentSelector

          formData={formData}

          setFormData={setFormData}

        />







        {/* Summary */}


        <SubscriptionSummary

          formData={formData}

        />







        {/* Button */}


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