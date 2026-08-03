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

    <section className="mt-8 space-y-6">



      {/* Header */}

      <div className="mb-6">


        <div
          className="
            flex
            items-center
            gap-3
          "
        >


          <div
            className="
              w-10
              h-10
              md:w-12
              md:h-12
              rounded-xl
              bg-[#ECF8F2]
              flex
              items-center
              justify-center
            "
          >

            <ClipboardCheck
              size={22}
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

              Review Application

            </h1>



            <p
              className="
                text-xs
                md:text-sm
                text-gray-500
                mt-1
              "
            >

              Confirm your information before submission.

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
            max-w-3xl
          "
        >

          Please carefully review all details below.
          Once submitted, your estate subscription will be
          processed by the Wealthland Estate team.

        </p>



      </div>







      {/* Property Information */}


      <ReviewSection title="Property Information">


        <Home
          className="text-[#0F5B3A]"
          size={22}
        />



        <div className="space-y-2 text-sm md:text-base">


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


        </div>


      </ReviewSection>








      {/* Personal Information */}


      <ReviewSection title="Personal Information">


        <UserRound
          className="text-[#0F5B3A]"
          size={22}
        />



        <div className="space-y-2 text-sm md:text-base">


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


        </div>


      </ReviewSection>

            {/* Next Of Kin Information */}


      <ReviewSection title="Next Of Kin">


        <UsersRound
          className="text-[#0F5B3A]"
          size={22}
        />



        <div className="space-y-2 text-sm md:text-base">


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



          <p>
            <strong>Address:</strong>{" "}
            {formData.nextOfKin.address || "-"}
          </p>



        </div>


      </ReviewSection>








      {/* Identification */}


      <ReviewSection title="Identification Verification">


        <CreditCard
          className="text-[#0F5B3A]"
          size={22}
        />



        <div className="space-y-2 text-sm md:text-base">


          <p>
            <strong>ID Type:</strong>{" "}
            {formData.identification.idType || "-"}
          </p>



          <p>
            <strong>ID Number:</strong>{" "}
            {formData.identification.idNumber || "-"}
          </p>



          <p>
            <strong>Passport:</strong>{" "}

            {
              formData.identification.passport
              ?
              "Uploaded Successfully"
              :
              "Not Uploaded"
            }

          </p>



          <p>
            <strong>ID Document:</strong>{" "}

            {
              formData.identification.idCard
              ?
              "Uploaded Successfully"
              :
              "Not Uploaded"
            }

          </p>



        </div>


      </ReviewSection>









      {/* Signature */}


      <ReviewSection title="Digital Signature">


        <PenLine
          className="text-[#0F5B3A]"
          size={22}
        />



        {

          formData.signature ? (

            <img
              src={formData.signature}
              alt="Digital Signature"
              className="
                h-24
                md:h-32
                rounded-xl
                border
                bg-white
                p-2
              "
            />

          ) : (

            <p className="text-gray-500 text-sm">

              No signature added

            </p>

          )

        }



      </ReviewSection>









      {/* Confirmation */}


      <div
        className="
          rounded-2xl
          bg-[#ECF8F2]
          border
          border-green-100
          p-4
        "
      >



        <label
          className="
            flex
            gap-3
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
              w-4
              h-4
              accent-[#0F5B3A]
            "

          />



          <span
            className="
              text-gray-600
              text-xs
              md:text-sm
              leading-5
            "
          >

            I confirm that all information provided is correct
            and I authorize Wealthland Estate Series to process
            my subscription application.

          </span>



        </label>





        <div
          className="
            mt-4
            flex
            items-center
            gap-2
            text-[#0F5B3A]
            text-xs
            md:text-sm
          "
        >


          <ShieldCheck
            size={18}
          />


          Your application information is protected.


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
              text-sm
            "
          >

            <ArrowLeft
              size={16}
            />

            Back

          </span>


        </Button>







        <Button

          onClick={nextStep}

          disabled={!confirmed}

        >


          <span
            className="
              flex
              items-center
              gap-1
              text-sm
            "
          >

            Continue


            <ArrowRight
              size={16}
            />

          </span>


        </Button>



      </div>





    </section>

  );

}


export default ReviewStep;