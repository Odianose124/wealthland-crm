import { useRef } from "react";
import {
  Camera,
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
    <section className="space-y-6">


      {/* Header */}

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Identification
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Passport Photograph
        </h2>

        <p className="text-gray-500 mt-3 max-w-3xl leading-7">
          Upload a clear passport photograph. Ensure your face is
          visible and the image quality is suitable for official
          customer documentation.
        </p>

      </div>



      {/* Main Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">


        <div className="grid lg:grid-cols-2 gap-10 items-center">


          {/* Upload Area */}

          <div>


            <div
              onClick={() => fileInput.current.click()}
              className="cursor-pointer rounded-[30px] border-2 border-dashed border-[#0F5B3A] bg-[#F7FCF8] p-10 transition hover:bg-[#ECF8F2]"
            >

              <div className="flex flex-col items-center text-center">


                <div className="w-20 h-20 rounded-full bg-[#ECF8F2] flex items-center justify-center">

                  <UploadCloud
                    size={38}
                    className="text-[#0F5B3A]"
                  />

                </div>


                <h3 className="mt-6 text-2xl font-bold text-[#0A472D]">
                  Upload Passport
                </h3>


                <p className="mt-3 text-gray-500 leading-7">
                  Click here to select your passport photograph.
                  JPG and PNG formats are accepted.
                </p>


                <button
                  type="button"
                  className="mt-6 bg-[#0F5B3A] text-white px-7 py-3 rounded-full font-semibold"
                >
                  Choose Image
                </button>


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

          <div className="flex justify-center">


            {formData.identification.passport ? (

              <div className="text-center">


                <div className="relative inline-block">


                  <img
                    src={URL.createObjectURL(
                      formData.identification.passport
                    )}
                    alt="Passport Preview"
                    className="w-56 h-56 rounded-[30px] object-cover border-4 border-[#0F5B3A] shadow-xl"
                  />


                  <div className="absolute -bottom-3 -right-3 bg-white rounded-full p-1">

                    <CheckCircle2
                      size={38}
                      className="text-green-600"
                    />

                  </div>


                </div>


                <p className="mt-6 font-bold text-[#0A472D]">
                  Passport Uploaded Successfully
                </p>


                <p className="text-sm text-gray-500 mt-2">
                  {formData.identification.passport.name}
                </p>


              </div>


            ) : (


              <div className="text-center">


                <div className="w-56 h-56 rounded-[30px] bg-[#ECF8F2] flex items-center justify-center">

                  <UserCircle2
                    size={100}
                    className="text-[#0F5B3A]"
                  />

                </div>


                <p className="mt-5 text-gray-500">
                  Passport preview will appear here
                </p>


              </div>


            )}


          </div>


        </div>




        {/* Security Notice */}


        <div className="mt-10 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex gap-4">


          <ShieldCheck
            size={24}
            className="text-[#0F5B3A] mt-1"
          />


          <div>


            <h4 className="font-bold text-[#0A472D]">
              Photo Requirement
            </h4>


            <p className="text-gray-600 leading-7 mt-2">
              Use a recent passport photograph with a clear face,
              good lighting and no obstruction. This will appear
              on your official subscriber profile.
            </p>


          </div>


        </div>



        {/* Footer */}


        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">


          <p className="text-sm text-gray-500">
            Clear passport image required.
          </p>


          <span className="text-sm font-semibold text-[#0F5B3A]">
            Required
          </span>


        </div>


      </div>


    </section>
  );
}


export default PassportUpload;