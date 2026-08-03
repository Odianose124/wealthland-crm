import {
  PhoneCall,
} from "lucide-react";


function PhoneField({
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
          NEXT OF KIN
        </p>


        <div className="h-5"></div>


        <p className="
          text-[11px]
          font-bold
          uppercase
          tracking-[0.12em]
          text-[#0A472D]
        ">
          Phone Number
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



        {/* Header */}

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


            <PhoneCall
              size={16}
              className="text-[#0F5B3A]"
            />


          </div>



          <span className="
            text-[11px]
            font-bold
            text-[#0A472D]
          ">
            Mobile Number
          </span>


        </div>








        {/* Input */}

        <input

          type="tel"

          value={
            formData.nextOfKin.phone || ""
          }


          onChange={(e)=>
            setFormData((prev)=>({

              ...prev,

              nextOfKin:{
                ...prev.nextOfKin,
                phone:e.target.value,
              },

            }))
          }


          placeholder="0801 234 5678"


          className="
            w-full
            rounded-xl
            border
            border-gray-200
            bg-[#FAFBFA]
            px-3
            py-3
            text-[11px]
            tracking-wide
            outline-none
            transition
            focus:border-[#0F5B3A]
            focus:ring-2
            focus:ring-green-100
          "

        />







        {/* Footer */}

        <div className="
          flex
          justify-between
          items-center
          mt-3
          pt-2
          border-t
          border-gray-100
        ">


          <span className="
            text-[9px]
            text-gray-500
          ">
            Active contact number required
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


export default PhoneField;