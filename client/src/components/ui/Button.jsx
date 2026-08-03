import { Loader2 } from "lucide-react";


function Button({
  children,
  type = "button",
  variant = "primary",
  onClick,
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = "right",
  className = "",
}) {



  const variants = {

    primary:
      `
      bg-[#0F5B3A]
      hover:bg-[#0A472D]
      text-white
      shadow-lg
      hover:shadow-xl
      `,


    secondary:
      `
      bg-white
      border
      border-[#0F5B3A]
      text-[#0F5B3A]
      hover:bg-[#ECF8F2]
      `,


    outline:
      `
      border-2
      border-[#0F5B3A]
      text-[#0F5B3A]
      hover:bg-[#0F5B3A]
      hover:text-white
      `,


    gold:
      `
      bg-[#D49F37]
      hover:bg-[#B98525]
      text-white
      shadow-lg
      `,

  };





  return (


    <button

      type={type}

      onClick={onClick}

      disabled={disabled || loading}


      className={`
        w-full
        md:w-auto
        min-w-[150px]

        flex
        items-center
        justify-center
        gap-2

        px-6
        py-3.5

        rounded-xl

        font-bold
        text-sm
        md:text-base

        transition-all
        duration-300

        active:scale-95

        disabled:opacity-50
        disabled:cursor-not-allowed

        ${variants[variant]}

        ${className}
      `}

    >



      {loading ? (

        <>

          <Loader2
            size={18}
            className="animate-spin"
          />

          Processing...

        </>


      ) : (


        <>


          {
            Icon && iconPosition === "left" && (

              <Icon size={18}/>

            )
          }





          {children}





          {
            Icon && iconPosition === "right" && (

              <Icon size={18}/>

            )
          }



        </>


      )}



    </button>


  );

}


export default Button;