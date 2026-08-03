import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

import logo from "../../assets/logo/wealthland-logo.png";


function Navbar() {

  const [open, setOpen] = useState(false);

  const location = useLocation();


  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Our Estates", path: "/estates" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];



  const isActive = (path) =>
    location.pathname === path;



  return (

    <>


      {/* NAVBAR */}

      <header
        className="
          fixed
          top-0
          left-0
          w-full
          z-50
        "
      >


        <div
          className="
            max-w-7xl
            mx-auto
            px-4
            md:px-8
          "
        >


          <div
            className="
              mt-3
              md:mt-5
              rounded-2xl
              bg-white/90
              backdrop-blur-xl
              shadow-xl
              border
              border-gray-100
            "
          >


            <div
              className="
                h-16
                md:h-20
                flex
                items-center
                justify-between
                px-4
                md:px-6
              "
            >



              {/* LOGO */}

              <Link to="/">

                <img

                  src={logo}

                  alt="Wealthland Estate"

                  className="
                    h-10
                    md:h-16
                    object-contain
                  "

                />

              </Link>





              {/* DESKTOP LINKS */}

              <nav
                className="
                  hidden
                  lg:flex
                  items-center
                  gap-8
                  text-sm
                  font-semibold
                  text-[#0A472D]
                "
              >

                {links.map((link)=>(

                  <Link

                    key={link.name}

                    to={link.path}

                    className={`
                      transition
                      duration-300
                      ${
                        isActive(link.path)
                        ?
                        "text-green-700"
                        :
                        "hover:text-green-600"
                      }
                    `}

                  >

                    {link.name}


                  </Link>


                ))}


              </nav>







              {/* SUBSCRIBE BUTTON */}


              <Link

                to="/subscribe"

                className="
                  hidden
                  lg:flex
                  bg-[#0F5B3A]
                  hover:bg-[#0A472D]
                  text-white
                  px-7
                  py-3
                  rounded-full
                  text-sm
                  font-bold
                  transition
                  shadow-md
                "

              >

                Subscribe

              </Link>






              {/* MOBILE BUTTON */}


              <button

                onClick={()=>setOpen(true)}

                className="
                  lg:hidden
                  text-[#0A472D]
                "

              >

                <HiMenuAlt3 size={28}/>


              </button>



            </div>



          </div>


        </div>



      </header>









      {/* MOBILE DRAWER */}


      <div

        className={`
          fixed
          top-0
          right-0
          h-screen
          w-64
          bg-white
          shadow-2xl
          z-[100]
          transition-transform
          duration-300
          ${
            open
            ?
            "translate-x-0"
            :
            "translate-x-full"
          }
        `}

      >



        <div
          className="
            flex
            items-center
            justify-between
            p-5
            border-b
          "
        >



          <img

            src={logo}

            alt="Wealthland"

            className="
              h-10
            "

          />



          <button

            onClick={()=>setOpen(false)}

            className="text-[#0A472D]"

          >

            <HiX size={28}/>

          </button>


        </div>






        <div

          className="
            flex
            flex-col
            gap-6
            p-6
            text-[#0A472D]
            font-semibold
          "

        >


          {links.map((link)=>(


            <Link

              key={link.name}

              to={link.path}

              onClick={()=>setOpen(false)}

              className={`
                ${
                  isActive(link.path)
                  ?
                  "text-green-700"
                  :
                  ""
                }
              `}

            >

              {link.name}


            </Link>


          ))}






          <Link

            to="/subscribe"

            onClick={()=>setOpen(false)}

            className="
              mt-3
              bg-[#0F5B3A]
              text-white
              py-3
              rounded-xl
              text-center
              font-bold
            "

          >

            Subscribe


          </Link>



        </div>


      </div>








      {/* OVERLAY */}

      {

        open &&

        <div

          onClick={()=>setOpen(false)}

          className="
            fixed
            inset-0
            bg-black/40
            z-[90]
          "

        />

      }



    </>

  );

}


export default Navbar;