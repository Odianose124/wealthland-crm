import {
  CreditCard,
  ShieldCheck,
  Hash,
} from "lucide-react";

function IDNumberField({
  formData,
  setFormData,
}) {

  return (

    <section className="space-y-3">


      {/* Heading */}

      <div>

        <p className="
          uppercase
          tracking-[0.15em]
          text-[9px]
          font-semibold
          text-[#0F5B3A]
        ">
          IDENTIFICATION
        </p>


        <div className="h-5"></div>


        <p className="
          text-[11px]
          font-bold
          uppercase
          tracking-[0.12em]
          text-[#0A472D]
        ">
          Identification Number
        </p>


      </div>







      {/* Card */}


      <div className="
        bg-white
        rounded-xl
        border
        border-gray-200
        p-3
      ">




        <div className="
          flex
          items-center
          gap-2
          mb-3
        ">



          <div className="
            w-8
            h-8
            rounded-lg
            bg-[#ECF8F2]
            flex
            items-center
            justify-center
          ">


            <CreditCard

              size={16}

              className="text-[#0F5B3A]"

            />


          </div>




          <span className="
            text-[11px]
            font-bold
            text-[#0A472D]
          ">
            ID Number
          </span>



        </div>







        {/* Input */}


        <div className="relative">


          <Hash

            size={14}

            className="
              absolute
              left-3
              top-1/2
              -translate-y-1/2
              text-[#0F5B3A]
            "

          />



          <input

            type="text"

            value={formData.identification.idNumber}


            onChange={(e)=>

              setFormData((prev)=>({

                ...prev,

                identification:{

                  ...prev.identification,

                  idNumber:e.target.value,

                },

              }))

            }


            placeholder="Enter identification number"


            className="
              w-full
              rounded-xl
              border
              border-gray-200
              bg-[#FAFBFA]
              pl-9
              pr-3
              py-3
              text-[11px]
              outline-none
              transition
              focus:border-[#0F5B3A]
              focus:ring-2
              focus:ring-green-100
            "

          />


        </div>







        {/* Security */}


        <div className="
          mt-3
          rounded-xl
          bg-[#ECF8F2]
          border
          border-green-100
          p-3
          flex
          gap-2
        ">



          <ShieldCheck

            size={14}

            className="
              text-[#0F5B3A]
              mt-1
            "

          />



          <p className="
            text-[9px]
            text-gray-600
            leading-4
          ">
            Your identification details are securely stored.
          </p>



        </div>







        {/* Footer */}


        <div className="
          mt-3
          pt-2
          border-t
          border-gray-100
          flex
          justify-between
          items-center
        ">


          <span className="
            text-[9px]
            text-gray-500
          ">
            Check number before submitting
          </span>



          <span className="
            text-[9px]
            font-semibold
            text-[#0F5B3A]
          ">
            Required
          </span>



        </div>




      </div>


    </section>

  );

}


export default IDNumberField;