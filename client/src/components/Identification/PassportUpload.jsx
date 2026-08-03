import { useRef } from "react";
import {
  UploadCloud,
  CheckCircle2,
  ShieldCheck,
  UserCircle2,
} from "lucide-react";

function PassportUpload({
  formData,
  setFormData,
}) {

  const fileInput = useRef(null);


  const handleFileChange = (e) => {

    const file = e.target.files[0];

    if (!file) return;


    setFormData((prev) => ({
      ...prev,
      identification: {
        ...prev.identification,
        passport: file,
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
          Passport Photograph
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
          flex-col
          md:flex-row
          gap-4
          items-center
        ">



          {/* Upload Box */}


          <div className="w-full">


            <div

              onClick={() => fileInput.current.click()}

              className="
                cursor-pointer
                rounded-xl
                border-2
                border-dashed
                border-[#0F5B3A]
                bg-[#F7FCF8]
                py-5
                px-3
                hover:bg-[#ECF8F2]
                transition
              "

            >


              <div className="
                flex
                flex-col
                items-center
                text-center
              ">


                <div className="
                  w-12
                  h-12
                  rounded-full
                  bg-[#ECF8F2]
                  flex
                  items-center
                  justify-center
                ">


                  <UploadCloud
                    size={22}
                    className="text-[#0F5B3A]"
                  />


                </div>




                <h3 className="
                  mt-3
                  text-[11px]
                  font-bold
                  text-[#0A472D]
                ">
                  Upload Photograph
                </h3>



                <p className="
                  mt-1
                  text-[9px]
                  text-gray-500
                ">
                  JPG or PNG only
                </p>



                <div className="
                  mt-3
                  rounded-lg
                  bg-[#0F5B3A]
                  px-3
                  py-2
                  text-[10px]
                  text-white
                  font-semibold
                ">
                  Choose Image
                </div>



              </div>


            </div>




            <input

              ref={fileInput}

              type="file"

              accept="image/*"

              onChange={handleFileChange}

              className="hidden"

            />


          </div>







          {/* Preview */}


          <div className="flex justify-center w-full">


            {formData.identification.passport ? (


              <div className="text-center">


                <div className="relative inline-block">


                  <img

                    src={URL.createObjectURL(
                      formData.identification.passport
                    )}

                    alt="Passport Preview"

                    className="
                      w-28
                      h-28
                      rounded-xl
                      object-cover
                      border-2
                      border-[#0F5B3A]
                    "

                  />



                  <div className="
                    absolute
                    -bottom-2
                    -right-2
                    bg-white
                    rounded-full
                  ">


                    <CheckCircle2

                      size={18}

                      className="text-green-600"

                    />


                  </div>


                </div>




                <p className="
                  mt-2
                  text-[10px]
                  font-bold
                  text-[#0A472D]
                ">
                  Uploaded
                </p>



              </div>


            ) : (


              <div className="text-center">


                <div className="
                  w-28
                  h-28
                  rounded-xl
                  bg-[#ECF8F2]
                  flex
                  items-center
                  justify-center
                ">


                  <UserCircle2

                    size={55}

                    className="text-[#0F5B3A]"

                  />


                </div>



                <p className="
                  mt-2
                  text-[9px]
                  text-gray-500
                ">
                  Preview
                </p>


              </div>


            )}


          </div>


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
            Use a clear recent passport photograph.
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
            Clear image required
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


export default PassportUpload;