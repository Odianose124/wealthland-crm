import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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


  const [step,setStep] = useState(1);



  const defaultForm = {


    property:{
      estate:"",
      plotType:"",
      plotSize:"",
      plots:1,
      payment:"",
      paymentPlan:"",
    },



    personal:{
      title:"",
      surname:"",
      firstName:"",
      otherName:"",
      gender:"",
      dob:"",
      maritalStatus:"",
      occupation:"",
      nationality:"Nigerian",
      stateOfOrigin:"",
      address:"",
      phone:"",
      email:"",
    },



    nextOfKin:{
      fullName:"",
      relationship:"",
      phone:"",
      email:"",
      address:"",
      occupation:"",
    },



    identification:{
      idType:"",
      idNumber:"",
      passport:null,
      idCard:null,
    },



    signature:null,

  };






  const [formData,setFormData] = useState(()=>{


    const saved =
      localStorage.getItem("wealthland_subscription");


    return saved
      ?
      JSON.parse(saved)
      :
      defaultForm;


  });







  /*
    AUTO SAVE FORM
  */


  useEffect(()=>{


    localStorage.setItem(
      "wealthland_subscription",
      JSON.stringify(formData)
    );


  },[formData]);







  const steps = [


    {
      number:1,
      title:"Property",
      icon:Building2,
    },


    {
      number:2,
      title:"Personal",
      icon:UserRound,
    },


    {
      number:3,
      title:"Next Of Kin",
      icon:UsersRound,
    },


    {
      number:4,
      title:"Identification",
      icon:CreditCard,
    },


    {
      number:5,
      title:"Signature",
      icon:PenLine,
    },


    {
      number:6,
      title:"Review",
      icon:ClipboardCheck,
    },


    {
      number:7,
      title:"Submit",
      icon:Send,
    },


    {
      number:8,
      title:"Completed",
      icon:CheckCircle2,
    },


  ];








  const nextStep = ()=>{


    setStep((prev)=>
      Math.min(prev + 1,8)
    );


  };






  const prevStep = ()=>{


    setStep((prev)=>
      Math.max(prev - 1,1)
    );


  };






  const progress =
    Math.round((step / steps.length) * 100);







  return (


    <div
      className="
        bg-white
        rounded-3xl
        md:rounded-[40px]
        shadow-2xl
        p-3
        sm:p-5
        md:p-10
      "
    >




      {/* HEADER */}


      <div className="mb-8">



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
                text-xl
                md:text-3xl
                font-extrabold
                text-[#0A472D]
              "
            >

              Estate Subscription

            </h2>



            <p
              className="
                text-gray-500
                text-sm
                mt-1
              "
            >

              Complete your application step by step

            </p>


          </div>





          <div
            className="
              text-right
            "
          >


            <p
              className="
                text-xs
                text-gray-500
              "
            >

              Progress

            </p>



            <p
              className="
                text-lg
                md:text-2xl
                font-bold
                text-[#0F5B3A]
              "
            >

              {progress}%

            </p>


          </div>



        </div>






        {/* DESKTOP TIMELINE */}


        <div
          className="
            hidden
            md:flex
            items-start
          "
        >



          {steps.map((item,index)=>{


            const Icon = item.icon;


            return (

              <div
                key={item.number}
                className="
                  flex
                  items-center
                  flex-1
                "
              >


                <div
                  className="
                    flex
                    flex-col
                    items-center
                    w-full
                  "
                >


                  <div
                    className={`
                      w-11
                      h-11
                      rounded-full
                      flex
                      items-center
                      justify-center
                      transition-all
                      ${
                        step >= item.number
                        ?
                        "bg-[#0F5B3A] text-white"
                        :
                        "bg-gray-200 text-gray-400"
                      }
                    `}
                  >


                    <Icon size={18}/>


                  </div>



                  <span
                    className="
                      text-[11px]
                      mt-2
                      font-semibold
                      text-center
                    "
                  >

                    {item.title}

                  </span>


                </div>





                {index !== steps.length-1 && (

                  <div
                    className={`
                      h-[3px]
                      flex-1
                      mx-2
                      ${
                        step > item.number
                        ?
                        "bg-[#0F5B3A]"
                        :
                        "bg-gray-200"
                      }
                    `}
                  />

                )}


              </div>


            );


          })}


        </div>

                {/* MOBILE PROGRESS */}


        <div
          className="
            md:hidden
            mt-6
          "
        >



          <div
            className="
              flex
              justify-between
              items-center
              mb-3
            "
          >


            <span
              className="
                text-xs
                font-semibold
                text-gray-500
              "
            >

              Step {step} of {steps.length}

            </span>



            <span
              className="
                text-xs
                font-bold
                text-[#0F5B3A]
              "
            >

              {steps[step-1].title}

            </span>


          </div>





          <div
            className="
              h-2
              bg-gray-200
              rounded-full
              overflow-hidden
            "
          >


            <motion.div

              initial={{
                width:0
              }}

              animate={{
                width:`${progress}%`
              }}

              transition={{
                duration:0.5
              }}

              className="
                h-full
                bg-[#0F5B3A]
              "

            />



          </div>



        </div>



      </div>









      {/* STEP CONTENT */}



      <AnimatePresence mode="wait">


        <motion.div

          key={step}


          initial={{
            opacity:0,
            x:40
          }}


          animate={{
            opacity:1,
            x:0
          }}


          exit={{
            opacity:0,
            x:-40
          }}


          transition={{
            duration:0.3
          }}

        >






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

              nextStep={nextStep}

              prevStep={prevStep}

              formData={formData}

            />

          )}







          {step === 8 && (

            <SuccessStep

              formData={formData}

            />

          )}






        </motion.div>


      </AnimatePresence>





    </div>


  );

}



export default MultiStepForm;