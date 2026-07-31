import { useState } from "react";

import {
  Building2,
  UserRound,
  UsersRound,
  CreditCard,
  PenLine,
  ClipboardCheck,
  Send,
  CheckCircle2,
} from "lucide-react";


import PropertyStep from "./Steps/PropertyStep";
import PersonalStep from "./Steps/PersonalStep";
import NextOfKinStep from "./Steps/NextOfKinStep";
import IdentificationStep from "./Steps/IdentificationStep";
import SignatureStep from "./Steps/SignatureStep";
import ReviewStep from "./Steps/ReviewStep";
import SubmitStep from "./Steps/SubmitStep";
import SuccessStep from "./Steps/SuccessStep";



function MultiStepForm() {


  const [step, setStep] = useState(1);



  const [formData, setFormData] = useState({

    property: {
      estate: "",
      plotType: "",
      plotSize: "",
      plots: 1,
      payment: "",
      paymentPlan: "",
    },


    personal: {
      title: "",
      surname: "",
      firstName: "",
      otherName: "",
      gender: "",
      dob: "",
      maritalStatus: "",
      occupation: "",
      nationality: "Nigerian",
      stateOfOrigin: "",
      address: "",
      phone: "",
      email: "",
    },


    nextOfKin: {
      fullName: "",
      relationship: "",
      phone: "",
      email: "",
      address: "",
      occupation: "",
    },


    identification: {
      idType: "",
      idNumber: "",
      passport: null,
      idCard: null,
    },


    signature: null,

  });





  const steps = [

    {
      number:1,
      title:"Property",
      icon:Building2
    },

    {
      number:2,
      title:"Personal",
      icon:UserRound
    },

    {
      number:3,
      title:"Next Of Kin",
      icon:UsersRound
    },

    {
      number:4,
      title:"Identification",
      icon:CreditCard
    },

    {
      number:5,
      title:"Signature",
      icon:PenLine
    },

    {
      number:6,
      title:"Review",
      icon:ClipboardCheck
    },

    {
      number:7,
      title:"Submit",
      icon:Send
    },

    {
      number:8,
      title:"Completed",
      icon:CheckCircle2
    },

  ];







  const nextStep = () => {

    setStep((prev)=>
      Math.min(prev + 1, 8)
    );

  };




  const prevStep = () => {

    setStep((prev)=>
      Math.max(prev - 1, 1)
    );

  };





  const progress = (step / 8) * 100;





  return (

    <div
      className="
        bg-white
        rounded-[40px]
        shadow-2xl
        p-5
        md:p-10
      "
    >






      {/* Progress Header */}



      <div className="mb-10">



        <div
          className="
            flex
            justify-between
            items-center
            mb-6
          "
        >


          <div>


            <h2
              className="
                text-2xl
                font-extrabold
                text-[#0A472D]
              "
            >

              Estate Subscription

            </h2>


            <p className="text-gray-500 mt-1">

              Complete your application step by step

            </p>


          </div>




          <div
            className="
              text-right
            "
          >

            <p className="
              text-sm
              text-gray-500
            ">

              Progress

            </p>


            <p
              className="
                text-xl
                font-bold
                text-[#0F5B3A]
              "
            >

              {Math.round(progress)}%

            </p>


          </div>


        </div>







        {/* Desktop Step Indicator */}



        <div
          className="
            hidden
            md:flex
            justify-between
            gap-2
          "
        >



          {steps.map((item)=>

            {

              const Icon=item.icon;

              return (

                <div
                  key={item.number}
                  className="
                    flex
                    flex-col
                    items-center
                    flex-1
                  "
                >


                  <div
                    className={`
                      w-12
                      h-12
                      rounded-full
                      flex
                      items-center
                      justify-center
                      transition
                      ${
                        step >= item.number
                        ?
                        "bg-[#0F5B3A] text-white"
                        :
                        "bg-gray-200 text-gray-400"
                      }
                    `}
                  >

                    <Icon
                      size={20}
                    />

                  </div>



                  <span
                    className={`
                      text-xs
                      mt-2
                      font-semibold
                      ${
                        step >= item.number
                        ?
                        "text-[#0F5B3A]"
                        :
                        "text-gray-400"
                      }
                    `}
                  >

                    {item.title}

                  </span>


                </div>

              )

            }

          )}



        </div>






        {/* Mobile Progress */}


        <div className="
          md:hidden
        ">


          <div
            className="
              flex
              justify-between
              text-sm
              mb-3
            "
          >

            <span>
              Step {step} of 8
            </span>


            <span>
              {steps[step-1].title}
            </span>


          </div>



          <div
            className="
              h-3
              bg-gray-200
              rounded-full
              overflow-hidden
            "
          >

            <div
              className="
                h-full
                bg-[#0F5B3A]
                transition-all
              "
              style={{
                width:`${progress}%`
              }}
            />


          </div>


        </div>




      </div>









      {/* Steps */}



      {step === 1 && (

        <PropertyStep

          nextStep={nextStep}

          formData={formData}

          setFormData={setFormData}

        />

      )}




      {step === 2 && (

        <PersonalStep

          nextStep={nextStep}

          prevStep={prevStep}

          formData={formData}

          setFormData={setFormData}

        />

      )}




      {step === 3 && (

        <NextOfKinStep

          nextStep={nextStep}

          prevStep={prevStep}

          formData={formData}

          setFormData={setFormData}

        />

      )}




      {step === 4 && (

        <IdentificationStep

          nextStep={nextStep}

          prevStep={prevStep}

          formData={formData}

          setFormData={setFormData}

        />

      )}




      {step === 5 && (

        <SignatureStep

          nextStep={nextStep}

          prevStep={prevStep}

          formData={formData}

          setFormData={setFormData}

        />

      )}




      {step === 6 && (

        <ReviewStep

          nextStep={nextStep}

          prevStep={prevStep}

          formData={formData}

        />

      )}




      {step === 7 && (

        <SubmitStep

          prevStep={prevStep}

          nextStep={nextStep}

          formData={formData}

        />

      )}




      {step === 8 && (

        <SuccessStep

          formData={formData}

        />

      )}



    </div>

  );

}


export default MultiStepForm;