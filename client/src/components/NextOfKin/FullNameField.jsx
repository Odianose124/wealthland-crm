import {
  UserRound,
} from "lucide-react";


function FullNameField({
  formData,
  setFormData,
}) {


  const updateField = (field, value) => {

    setFormData((prev) => ({
      ...prev,
      nextOfKin: {
        ...prev.nextOfKin,
        [field]: value,
      },
    }));

  };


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
          Full Legal Name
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



        {/* Title */}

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


            <UserRound
              size={16}
              className="text-[#0F5B3A]"
            />


          </div>



          <span className="
            text-[11px]
            font-bold
            text-[#0A472D]
          ">
            Applicant's Name
          </span>


        </div>







        {/* Name Inputs */}

        <div className="
          grid
          grid-cols-3
          gap-2
        ">


          {/* Surname */}

          <div>

            <label className="
              text-[9px]
              text-gray-500
            ">
              Surname
            </label>


            <input

              type="text"

              value={
                formData.nextOfKin.surname || ""
              }


              onChange={(e)=>
                updateField(
                  "surname",
                  e.target.value
                )
              }


              placeholder="Surname"


              className="
                w-full
                mt-1
                rounded-xl
                border
                border-gray-200
                bg-[#FAFBFA]
                px-3
                py-2.5
                text-[11px]
                outline-none
                transition
                focus:border-[#0F5B3A]
                focus:ring-2
                focus:ring-green-100
              "

            />

          </div>








          {/* First Name */}

          <div>

            <label className="
              text-[9px]
              text-gray-500
            ">
              First Name
            </label>


            <input

              type="text"

              value={
                formData.nextOfKin.firstName || ""
              }


              onChange={(e)=>
                updateField(
                  "firstName",
                  e.target.value
                )
              }


              placeholder="First Name"


              className="
                w-full
                mt-1
                rounded-xl
                border
                border-gray-200
                bg-[#FAFBFA]
                px-3
                py-2.5
                text-[11px]
                outline-none
                transition
                focus:border-[#0F5B3A]
                focus:ring-2
                focus:ring-green-100
              "

            />

          </div>









          {/* Other Name */}

          <div>

            <label className="
              text-[9px]
              text-gray-500
            ">

              Other Name

              <span className="
                ml-1
                text-[#0F5B3A]
              ">
                Optional
              </span>


            </label>



            <input

              type="text"

              value={
                formData.nextOfKin.otherName || ""
              }


              onChange={(e)=>
                updateField(
                  "otherName",
                  e.target.value
                )
              }


              placeholder="Other Name"


              className="
                w-full
                mt-1
                rounded-xl
                border
                border-gray-200
                bg-[#FAFBFA]
                px-3
                py-2.5
                text-[11px]
                outline-none
                transition
                focus:border-[#0F5B3A]
                focus:ring-2
                focus:ring-green-100
              "

            />

          </div>


        </div>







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
            Important: Match official documents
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


export default FullNameField;