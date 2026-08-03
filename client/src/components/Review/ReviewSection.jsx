import {
  FileText,
  CheckCircle2,
} from "lucide-react";


function ReviewSection({
  title,
  icon: Icon = FileText,
  children,
}) {


  return (

    <section className="mb-5">


      <div
        className="
          rounded-3xl
          border
          border-gray-200
          bg-white
          shadow-lg
          overflow-hidden
        "
      >



        {/* Header */}

        <div
          className="
            flex
            items-center
            gap-3
            bg-gradient-to-r
            from-[#0F5B3A]
            to-[#0A472D]
            px-4
            py-4
            md:px-7
            md:py-5
          "
        >



          <div
            className="
              w-9
              h-9
              md:w-12
              md:h-12
              rounded-xl
              md:rounded-2xl
              bg-white/20
              flex
              items-center
              justify-center
              flex-shrink-0
            "
          >


            <Icon
              size={18}
              className="text-white md:w-6 md:h-6"
            />


          </div>





          <div className="flex-1">


            <h2
              className="
                text-sm
                md:text-2xl
                font-extrabold
                text-white
              "
            >

              {title}

            </h2>



            <div
              className="
                flex
                items-center
                gap-1.5
                mt-1
                text-green-100
                text-[10px]
                md:text-sm
              "
            >


              <CheckCircle2
                size={12}
                className="md:w-4 md:h-4"
              />


              Completed Information


            </div>



          </div>



        </div>









        {/* Content */}


        <div
          className="
            p-4
            md:p-7
            grid
            grid-cols-2
            gap-4
            md:gap-6
          "
        >

          {children}


        </div>





      </div>



    </section>

  );

}


export default ReviewSection;