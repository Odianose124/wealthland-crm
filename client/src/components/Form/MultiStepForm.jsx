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
  AlertCircle,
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


  const [error,setError] = useState("");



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
      localStorage.getItem(
        "wealthland_subscription"
      );


    return saved
      ?
      JSON.parse(saved)
      :
      defaultForm;


  });







  /*
      AUTO SAVE
  */


  useEffect(()=>{


    localStorage.setItem(
      "wealthland_subscription",
      JSON.stringify(formData)
    );


  },[formData]);









  /*
      VALIDATION SYSTEM
  */


  const validateStep = ()=>{


    setError("");



    // PROPERTY VALIDATION

    if(step === 1){


      const property =
        formData.property;



      if(
        !property.estate ||
        !property.plotType ||
        !property.plotSize ||
        !property.payment
      ){

        setError(
          "Please complete all property information before continuing."
        );


        return false;

      }



      if(
        property.payment === "Installment" &&
        !property.paymentPlan
      ){

        setError(
          "Please select your installment payment plan."
        );


        return false;

      }


    }







    // PERSONAL VALIDATION


    if(step === 2){


      const personal =
        formData.personal;



      if(
        !personal.title ||
        !personal.firstName ||
        !personal.surname ||
        !personal.gender ||
        !personal.dob ||
        !personal.phone ||
        !personal.email ||
        !personal.address
      ){


        setError(
          "Please complete your personal information."
        );


        return false;


      }


    }






    // NEXT OF KIN VALIDATION


    if(step === 3){


      const kin =
        formData.nextOfKin;



      if(
        !kin.fullName ||
        !kin.relationship ||
        !kin.phone
      ){


        setError(
          "Please complete your next of kin information."
        );


        return false;


      }


    }







    // IDENTIFICATION VALIDATION


    if(step === 4){


      const id =
        formData.identification;



      if(
        !id.idType ||
        !id.idNumber ||
        !id.passport ||
        !id.idCard
      ){


        setError(
          "Please upload and complete your identification details."
        );


        return false;


      }


    }







    // SIGNATURE VALIDATION


    if(step === 5){


      if(!formData.signature){


        setError(
          "Please provide your digital signature before continuing."
        );


        return false;


      }


    }




    return true;


  };







  const nextStep = ()=>{


    if(!validateStep()){

      return;

    }



    setStep((prev)=>
      Math.min(prev + 1,8)
    );


    window.scrollTo({
      top:0,
      behavior:"smooth"
    });


  };






  const prevStep = ()=>{


    setError("");



    setStep((prev)=>
      Math.max(prev - 1,1)
    );


    window.scrollTo({
      top:0,
      behavior:"smooth"
    });


  };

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






  const progress =
    Math.round(
      (step / steps.length) * 100
    );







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









        {/* ERROR MESSAGE */}


        {
          error && (

            <motion.div

              initial={{
                opacity:0,
                y:-10
              }}

              animate={{
                opacity:1,
                y:0
              }}

              className="
                mb-6
                flex
                items-center
                gap-3
                bg-red-50
                border
                border-red-200
                text-red-600
                rounded-xl
                p-4
                text-sm
              "

            >

              <AlertCircle
                size={20}
              />


              {error}


            </motion.div>


          )
        }









        {/* DESKTOP TIMELINE */}


        <div
          className="
            hidden
            md:flex
            items-start
          "
        >



          {
            steps.map((item,index)=>{


              const Icon =
                item.icon;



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







                  {
                    index !== steps.length - 1 && (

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

                    )
                  }



                </div>


              );


            })
          }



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