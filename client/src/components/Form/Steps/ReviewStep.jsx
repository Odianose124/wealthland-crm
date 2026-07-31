import { useState } from "react";

import {
  ClipboardCheck,
  Home,
  UserRound,
  UsersRound,
  CreditCard,
  PenLine,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";


import Button from "../../ui/Button";
import ReviewSection from "../../Review/ReviewSection";



function ReviewStep({
  nextStep,
  prevStep,
  formData,
}) {


  const [confirmed, setConfirmed] = useState(false);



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

            <ClipboardCheck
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

              Review Application

            </h1>


            <p
              className="
                text-green-100
                mt-1
              "
            >

              Confirm your information before submission.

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

          Please carefully review all details below.
          Once submitted, your estate subscription will be
          processed by the Wealthland Estate team.

        </p>


      </div>









      {/* Property */}


      <ReviewSection title="Property Information">


        <Home
          className="text-[#0F5B3A]"
          size={26}
        />



        <p>
          <strong>Estate:</strong>{" "}
          {formData.property.estate || "-"}
        </p>



        <p>
          <strong>Plot Type:</strong>{" "}
          {formData.property.plotType || "-"}
        </p>



        <p>
          <strong>Plot Size:</strong>{" "}
          {formData.property.plotSize || "-"}
        </p>



        <p>
          <strong>Number of Plots:</strong>{" "}
          {formData.property.plots}
        </p>



        <p>
          <strong>Payment:</strong>{" "}
          {formData.property.payment || "-"}
        </p>



        {
          formData.property.payment === "Installment" && (

            <p>

              <strong>Payment Plan:</strong>{" "}
              {formData.property.paymentPlan || "-"}

            </p>

          )
        }


      </ReviewSection>









      {/* Personal */}


      <ReviewSection title="Personal Information">


        <UserRound
          className="text-[#0F5B3A]"
          size={26}
        />



        <p>
          <strong>Name:</strong>{" "}
          {formData.personal.title}{" "}
          {formData.personal.firstName}{" "}
          {formData.personal.surname}
        </p>



        <p>
          <strong>Gender:</strong>{" "}
          {formData.personal.gender || "-"}
        </p>



        <p>
          <strong>Date Of Birth:</strong>{" "}
          {formData.personal.dob || "-"}
        </p>



        <p>
          <strong>Occupation:</strong>{" "}
          {formData.personal.occupation || "-"}
        </p>



        <p>
          <strong>Phone:</strong>{" "}
          {formData.personal.phone || "-"}
        </p>



        <p>
          <strong>Email:</strong>{" "}
          {formData.personal.email || "-"}
        </p>



        <p>
          <strong>Address:</strong>{" "}
          {formData.personal.address || "-"}
        </p>


      </ReviewSection>









      {/* Next Of Kin */}


      <ReviewSection title="Next Of Kin">


        <UsersRound
          className="text-[#0F5B3A]"
          size={26}
        />



        <p>
          <strong>Name:</strong>{" "}
          {formData.nextOfKin.fullName || "-"}
        </p>



        <p>
          <strong>Relationship:</strong>{" "}
          {formData.nextOfKin.relationship || "-"}
        </p>



        <p>
          <strong>Phone:</strong>{" "}
          {formData.nextOfKin.phone || "-"}
        </p>



        <p>
          <strong>Email:</strong>{" "}
          {formData.nextOfKin.email || "-"}
        </p>



      </ReviewSection>









      {/* Identification */}


      <ReviewSection title="Identification">


        <CreditCard
          className="text-[#0F5B3A]"
          size={26}
        />



        <p>
          <strong>ID Type:</strong>{" "}
          {formData.identification.idType || "-"}
        </p>



        <p>
          <strong>ID Number:</strong>{" "}
          {formData.identification.idNumber || "-"}
        </p>



      </ReviewSection>









      {/* Signature */}


      <ReviewSection title="Digital Signature">


        <PenLine
          className="text-[#0F5B3A]"
          size={26}
        />



        {
          formData.signature ? (

            <img

              src={formData.signature}

              alt="Signature"

              className="
                h-32
                rounded-xl
                border
                bg-white
                p-3
              "

            />

          ) : (

            <p className="text-gray-500">

              No signature added

            </p>

          )
        }


      </ReviewSection>









      {/* Confirmation */}


      <div
        className="
          rounded-3xl
          bg-[#ECF8F2]
          border
          border-green-100
          p-6
        "
      >



        <label
          className="
            flex
            gap-4
            items-start
            cursor-pointer
          "
        >


          <input

            type="checkbox"

            checked={confirmed}

            onChange={(e)=>
              setConfirmed(e.target.checked)
            }

            className="
              mt-1
              w-5
              h-5
              accent-[#0F5B3A]
            "

          />



          <span
            className="
              text-gray-700
              leading-7
            "
          >

            I confirm that all information provided is correct
            and I authorize Wealthland Estate Series to process
            my subscription application.

          </span>


        </label>



        <div
          className="
            mt-5
            flex
            items-center
            gap-3
            text-[#0F5B3A]
          "
        >

          <ShieldCheck
            size={20}
          />


          Your application information is protected.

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

          <span className="flex items-center gap-2">

            <ArrowLeft
              size={18}
            />

            Back

          </span>


        </Button>





        <Button

          onClick={nextStep}

          disabled={!confirmed}

        >

          <span className="flex items-center gap-2">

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


export default ReviewStep;