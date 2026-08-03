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

    <section className="mt-6 space-y-6">



      {/* Header */}

      <div
        className="
          mb-5
        "
      >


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

            <UserRound
              size={18}
              className="
                text-[#0F5B3A]
                md:w-5
                md:h-5
              "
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

              Personal Information

            </h1>




            <p
              className="
                text-gray-500
                text-xs
                md:text-sm
                mt-1
              "
            >

              Tell us about yourself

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

          Provide your personal information

        </p>



      </div>









      {/* Personal Form */}


      <div
        className="
          bg-white
          rounded-[25px]
          border
          border-gray-200
          shadow-lg
          p-3
          md:p-6
          space-y-5
        "
      >



        {/* Title */}

        <TitleSelector
          formData={formData}
          setFormData={setFormData}
        />





        {/* Names */}

        <NameFields
          formData={formData}
          setFormData={setFormData}
        />









        {/* Gender + DOB */}

        <div
          className="
            grid
            grid-cols-2
            gap-2
          "
        >

          <GenderSelector
            formData={formData}
            setFormData={setFormData}
          />


          <DateOfBirth
            formData={formData}
            setFormData={setFormData}
          />


        </div>









        {/* Marital + Occupation */}

        <div
          className="
            grid
            grid-cols-2
            gap-2
          "
        >

          <MaritalStatus
            formData={formData}
            setFormData={setFormData}
          />


          <OccupationField
            formData={formData}
            setFormData={setFormData}
          />


        </div>









        {/* Nationality + State */}

        <div
          className="
            grid
            grid-cols-2
            gap-2
          "
        >

          <NationalityField
            formData={formData}
            setFormData={setFormData}
          />



          <StateOfOrigin
            formData={formData}
            setFormData={setFormData}
          />


        </div>









        {/* Contact */}

        <ContactDetails
          formData={formData}
          setFormData={setFormData}
        />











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
          size={22}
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
              text-xs
              md:text-sm
            "
          >

            Your Information Is Secure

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


export default PersonalStep;