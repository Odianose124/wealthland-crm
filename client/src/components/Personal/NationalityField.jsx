import {
  Globe2,
  ChevronDown,
} from "lucide-react";


function NationalityField({
  formData,
  setFormData,
}) {


  const nationalities = [
    "Nigerian",
    "Ghanaian",
    "American",
    "British",
    "Canadian",
    "South African",
    "Other",
  ];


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
          PERSONAL INFORMATION
        </p>


        <div className="h-5"></div>


        <p className="
          text-[11px]
          font-bold
          uppercase
          tracking-[0.12em]
          text-[#0A472D]
        ">
          Nationality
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

            <Globe2
              size={16}
              className="text-[#0F5B3A]"
            />

          </div>


          <span className="
            text-[11px]
            font-bold
            text-[#0A472D]
          ">
            Country
          </span>


        </div>






        <div className="relative">


          <select
            value={formData.personal.nationality}
            onChange={(e)=>
              setFormData((prev)=>({
                ...prev,
                personal:{
                  ...prev.personal,
                  nationality:e.target.value,
                }
              }))
            }
            className="
              w-full
              appearance-none
              rounded-xl
              border
              border-gray-200
              bg-[#FAFBFA]
              px-3
              py-3
              pr-8
              text-[11px]
              font-medium
              outline-none
              focus:border-[#0F5B3A]
              focus:ring-2
              focus:ring-green-100
            "
          >


            {nationalities.map((country)=>(

              <option
                key={country}
                value={country}
              >
                {country}
              </option>

            ))}


          </select>



          <ChevronDown
            size={14}
            className="
              absolute
              right-3
              top-1/2
              -translate-y-1/2
              text-[#0F5B3A]
              pointer-events-none
            "
          />


        </div>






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
            Official document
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


export default NationalityField;