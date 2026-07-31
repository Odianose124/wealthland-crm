import {
  UserRound,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";


import Button from "../../ui/Button";


import TitleSelector from "../../Personal/TitleSelector";
import NameFields from "../../Personal/NameFields";
import GenderSelector from "../../Personal/GenderSelector";
import DateOfBirth from "../../Personal/DateOfBirth";
import MaritalStatus from "../../Personal/MaritalStatus";
import OccupationField from "../../Personal/OccupationField";
import NationalityField from "../../Personal/NationalityField";
import StateOfOrigin from "../../Personal/StateOfOrigin";
import ContactDetails from "../../Personal/ContactDetails";
import AddressField from "../../Personal/AddressField";



function PersonalStep({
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

            <UserRound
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

              Personal Information

            </h1>


            <p
              className="
                text-green-100
                mt-1
              "
            >

              Tell us about yourself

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

          Complete your personal profile details below.
          This information will be used for your official
          Wealthland Estate subscription records and ownership
          documentation.

        </p>



      </div>







      {/* Personal Form */}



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



        <TitleSelector

          formData={formData}

          setFormData={setFormData}

        />



        <NameFields

          formData={formData}

          setFormData={setFormData}

        />



        <GenderSelector

          formData={formData}

          setFormData={setFormData}

        />



        <DateOfBirth

          formData={formData}

          setFormData={setFormData}

        />



        <MaritalStatus

          formData={formData}

          setFormData={setFormData}

        />



        <OccupationField

          formData={formData}

          setFormData={setFormData}

        />



        <NationalityField

          formData={formData}

          setFormData={setFormData}

        />



        <StateOfOrigin

          formData={formData}

          setFormData={setFormData}

        />



        <ContactDetails

          formData={formData}

          setFormData={setFormData}

        />



        <AddressField

          formData={formData}

          setFormData={setFormData}

        />



      </div>








      {/* Privacy Notice */}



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

            Your Information Is Secure

          </h3>




          <p
            className="
              text-gray-600
              mt-2
              leading-7
            "
          >

            All personal details provided are securely stored
            and used only for estate documentation, verification,
            and communication purposes.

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


export default PersonalStep;