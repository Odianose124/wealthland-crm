import {
  UsersRound,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";


import Button from "../../ui/Button";


import FullNameField from "../../NextOfKin/FullNameField";
import RelationshipField from "../../NextOfKin/RelationshipField";
import PhoneField from "../../NextOfKin/PhoneField";
import EmailField from "../../NextOfKin/EmailField";
import OccupationField from "../../NextOfKin/OccupationField";
import AddressField from "../../NextOfKin/AddressField";



function NextOfKinStep({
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

            <UsersRound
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

              Next Of Kin Information

            </h1>



            <p
              className="
                text-gray-500
                text-xs
                md:text-sm
                mt-1
              "
            >

              Tell us about your emergency contact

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

          Provide your next of kin information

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





        {/* Full Name */}

        <FullNameField

          formData={formData}

          setFormData={setFormData}

        />







        {/* Relationship + Phone */}

        <div
          className="
            grid
            grid-cols-2
            gap-2
          "
        >


          <RelationshipField

            formData={formData}

            setFormData={setFormData}

          />



          <PhoneField

            formData={formData}

            setFormData={setFormData}

          />


        </div>







        {/* Email + Occupation */}

        <div
          className="
            grid
            grid-cols-2
            gap-2
          "
        >


          <EmailField

            formData={formData}

            setFormData={setFormData}

          />



          <OccupationField

            formData={formData}

            setFormData={setFormData}

          />


        </div>







        {/* Address */}

        <AddressField

          formData={formData}

          setFormData={setFormData}

        />



      </div>









      {/* Security Notice */}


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

            Privacy & Security

          </h3>





          <p
            className="
              text-gray-600
              text-xs
              md:text-sm
              mt-1
              leading-5
            "
          >

            Your next of kin details are securely stored and used
            only for official estate documentation purposes.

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


export default NextOfKinStep;