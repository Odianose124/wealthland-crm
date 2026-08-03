import {
  ArrowRight,
  ShieldCheck,
  FileCheck,
  MapPin,
} from "lucide-react";

import { motion } from "framer-motion";

import Slideshow from "../Slideshow/Slideshow";


function Hero() {


  return (

    <section
      className="
        relative
        min-h-screen
        overflow-hidden
      "
    >


      {/* Background Slider */}

      <Slideshow />



      {/* Overlay */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-black/60
          via-black/50
          to-[#0A472D]/70
        "
      />





      {/* Content */}


      <div
        className="
          relative
          z-10
          min-h-screen
          flex
          flex-col
          justify-center
          items-center
          text-center
          px-5
        "
      >



        <motion.div

          initial={{
            opacity:0,
            y:40
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.8
          }}

          className="
            max-w-4xl
          "

        >




          <p
            className="
              text-green-300
              uppercase
              tracking-[0.3em]
              text-xs
              md:text-sm
              font-bold
              mb-5
            "
          >

            Wealthland Estate Series

          </p>





          <h1
            className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              font-extrabold
              text-white
              leading-tight
            "
          >

            Own Genuine Land.
            <br/>

            Build Your Future.

          </h1>






          <p
            className="
              mt-6
              text-sm
              sm:text-base
              md:text-xl
              text-gray-200
              max-w-2xl
              mx-auto
              leading-7
            "
          >

            Invest in strategically located properties
            with secure documentation and flexible
            payment options through Wealthland Estate Series.

          </p>






          {/* Button */}


          <button

            className="
              mt-10
              group
              bg-[#0F5B3A]
              hover:bg-[#087044]
              text-white
              px-8
              py-4
              rounded-full
              font-bold
              shadow-2xl
              transition
              flex
              items-center
              gap-3
              mx-auto
            "

          >

            Start Subscription


            <ArrowRight
              size={20}
              className="
                group-hover:translate-x-1
                transition
              "
            />


          </button>







          {/* Trust Cards */}


          <div
            className="
              mt-12
              grid
              grid-cols-3
              gap-3
              max-w-xl
              mx-auto
            "
          >



            <div
              className="
                bg-white/10
                backdrop-blur-md
                rounded-2xl
                p-3
                text-white
              "
            >

              <ShieldCheck
                size={22}
                className="mx-auto mb-2 text-green-300"
              />

              <p
                className="
                  text-[10px]
                  md:text-xs
                "
              >

                Verified Estate

              </p>


            </div>





            <div
              className="
                bg-white/10
                backdrop-blur-md
                rounded-2xl
                p-3
                text-white
              "
            >

              <FileCheck
                size={22}
                className="mx-auto mb-2 text-green-300"
              />


              <p
                className="
                  text-[10px]
                  md:text-xs
                "
              >

                Secure Documents

              </p>


            </div>






            <div
              className="
                bg-white/10
                backdrop-blur-md
                rounded-2xl
                p-3
                text-white
              "
            >

              <MapPin
                size={22}
                className="mx-auto mb-2 text-green-300"
              />


              <p
                className="
                  text-[10px]
                  md:text-xs
                "
              >

                Prime Locations

              </p>


            </div>



          </div>





        </motion.div>


      </div>


    </section>

  );

}


export default Hero;