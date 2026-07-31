import {
  CheckCircle2,
  Download,
  Home,
  UserRound,
  CreditCard,
  FileText,
  ShieldCheck,
} from "lucide-react";


import Button from "../../ui/Button";



function SuccessStep({
  formData,
}) {


  const subscriptionId = `WES-${new Date()
    .toISOString()
    .slice(0, 10)
    .replaceAll("-", "")}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;



  return (

    <section className="mt-12">



      <div
        className="
          rounded-[40px]
          bg-gradient-to-br
          from-[#0F5B3A]
          to-[#0A472D]
          p-8
          md:p-12
          text-white
          shadow-2xl
          text-center
        "
      >



        {/* Success Icon */}


        <div
          className="
            w-24
            h-24
            rounded-full
            bg-white/20
            flex
            items-center
            justify-center
            mx-auto
            mb-8
          "
        >

          <CheckCircle2
            size={55}
          />

        </div>






        <h1
          className="
            text-3xl
            md:text-5xl
            font-extrabold
          "
        >

          Application Completed

        </h1>



        <p
          className="
            text-green-100
            mt-5
            max-w-2xl
            mx-auto
            leading-8
          "
        >

          Congratulations! Your Wealthland Estate subscription
          application has been successfully received.

          Our team will review your information and contact you
          with the next steps.

        </p>





      </div>








      {/* Subscription Card */}



      <div
        className="
          mt-8
          bg-white
          rounded-[35px]
          border
          border-gray-200
          shadow-xl
          p-6
          md:p-10
        "
      >



        <div
          className="
            flex
            items-center
            gap-3
            mb-8
          "
        >

          <FileText
            className="text-[#0F5B3A]"
            size={28}
          />


          <h2
            className="
              text-2xl
              font-extrabold
              text-[#0A472D]
            "
          >

            Subscription Details

          </h2>


        </div>







        <div
          className="
            grid
            md:grid-cols-2
            gap-6
          "
        >




          <div
            className="
              rounded-2xl
              bg-[#ECF8F2]
              p-5
            "
          >

            <p className="text-gray-500 text-sm">
              Subscription ID
            </p>


            <h3
              className="
                font-bold
                text-[#0F5B3A]
                mt-2
              "
            >

              {subscriptionId}

            </h3>


          </div>







          <div
            className="
              rounded-2xl
              bg-[#ECF8F2]
              p-5
            "
          >

            <p className="text-gray-500 text-sm">
              Applicant
            </p>


            <h3 className="font-bold text-[#0F5B3A] mt-2">

              {formData.personal.firstName}{" "}
              {formData.personal.surname}

            </h3>


          </div>






          <div
            className="
              rounded-2xl
              bg-[#ECF8F2]
              p-5
            "
          >

            <div className="flex gap-2 items-center">

              <Home
                size={20}
                className="text-[#0F5B3A]"
              />

              <p className="text-gray-500 text-sm">
                Estate
              </p>

            </div>


            <h3 className="font-bold text-[#0F5B3A] mt-2">

              {formData.property.estate}

            </h3>


          </div>







          <div
            className="
              rounded-2xl
              bg-[#ECF8F2]
              p-5
            "
          >

            <div className="flex gap-2 items-center">

              <CreditCard
                size={20}
                className="text-[#0F5B3A]"
              />

              <p className="text-gray-500 text-sm">
                Payment
              </p>

            </div>


            <h3 className="font-bold text-[#0F5B3A] mt-2">

              {formData.property.payment}

            </h3>


          </div>







        </div>



      </div>









      {/* Security Message */}



      <div
        className="
          mt-8
          rounded-3xl
          bg-[#ECF8F2]
          border
          border-green-100
          p-6
          flex
          gap-4
        "
      >


        <ShieldCheck

          className="
            text-[#0F5B3A]
            mt-1
          "

          size={28}

        />


        <p
          className="
            text-gray-600
            leading-7
          "
        >

          Your subscription record has been securely stored.
          Keep your Subscription ID for future reference.

        </p>


      </div>









      {/* Download Button */}



      <div
        className="
          mt-8
          flex
          justify-center
        "
      >

        <Button>

          <span
            className="
              flex
              items-center
              gap-2
            "
          >

            <Download
              size={18}
            />

            Download Subscription PDF

          </span>


        </Button>


      </div>






    </section>

  );

}


export default SuccessStep;