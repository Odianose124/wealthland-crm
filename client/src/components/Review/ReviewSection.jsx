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

    <section className="mb-8">


      <div className="
        rounded-[30px]
        border
        border-gray-200
        bg-white
        shadow-lg
        overflow-hidden
      ">


        {/* Header */}

        <div className="
          flex
          items-center
          gap-4
          bg-gradient-to-r
          from-[#0F5B3A]
          to-[#0A472D]
          px-7
          py-5
        ">


          <div className="
            w-12
            h-12
            rounded-2xl
            bg-white/20
            flex
            items-center
            justify-center
          ">

            <Icon
              size={24}
              className="text-white"
            />

          </div>



          <div className="flex-1">

            <h2 className="
              text-xl
              md:text-2xl
              font-extrabold
              text-white
            ">
              {title}
            </h2>


            <div className="
              flex
              items-center
              gap-2
              mt-1
              text-green-100
              text-sm
            ">

              <CheckCircle2
                size={16}
              />

              Completed Information

            </div>


          </div>


        </div>





        {/* Content */}


        <div className="
          p-7
          space-y-4
        ">

          {children}

        </div>



      </div>



    </section>

  );

}


export default ReviewSection;