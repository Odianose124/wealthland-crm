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

            <UsersRound
              size={30}
            />

          </div>



          <div>

            <h1
              className="
                text-3xl
                font-extrabold
              "
            >

              Next of Kin Information

            </h1>


            <p
              className="
                text-green-100
                mt-1
              "
            >

              Provide details of your emergency contact person.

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

          Your next of kin information helps Wealthland Estate
          maintain proper ownership records and provide a trusted
          contact person when required.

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
          p-6
          md:p-10
        "
      >



        <FullNameField

          formData={formData}

          setFormData={setFormData}

        />



        <RelationshipField

          formData={formData}

          setFormData={setFormData}

        />



        <PhoneField

          formData={formData}

          setFormData={setFormData}

        />



        <EmailField

          formData={formData}

          setFormData={setFormData}

        />



        <OccupationField

          formData={formData}

          setFormData={setFormData}

        />



        <AddressField

          formData={formData}

          setFormData={setFormData}

        />



      </div>







      {/* Security Notice */}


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
          size={26}
          className="text-[#0F5B3A] mt-1"
        />



        <div>


          <h3
            className="
              font-bold
              text-[#0A472D]
            "
          >

            Privacy & Security

          </h3>



          <p
            className="
              text-gray-600
              mt-2
              leading-7
            "
          >

            Your next of kin details are stored securely and
            only used for official estate documentation purposes.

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


export default NextOfKinStep;