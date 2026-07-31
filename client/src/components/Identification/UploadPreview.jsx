import {
  Image,
  FileCheck,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

function UploadPreview({
  formData,
}) {

  const passport =
    formData.identification.passport;

  const idCard =
    formData.identification.idCard;


  return (
    <section className="space-y-6">


      {/* Header */}

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Verification
        </p>


        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Document Upload Summary
        </h2>


        <p className="text-gray-500 mt-3 leading-7 max-w-3xl">
          Review your uploaded documents carefully before
          submitting your subscription application.
        </p>


      </div>



      {/* Main Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">


        <div className="grid lg:grid-cols-2 gap-8">



          {/* Passport */}

          <div className="rounded-[28px] border border-gray-200 p-6">


            <div className="flex items-center gap-3 mb-6">

              <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

                <Image
                  size={24}
                  className="text-[#0F5B3A]"
                />

              </div>


              <div>

                <h3 className="font-bold text-[#0A472D] text-lg">
                  Passport Photograph
                </h3>


                <p className="text-sm text-gray-500">
                  Profile Identification Photo
                </p>


              </div>


            </div>



            {passport ? (

              <div>


                <img
                  src={URL.createObjectURL(passport)}
                  alt="Passport Preview"
                  className="w-48 h-48 object-cover rounded-[25px] border-4 border-[#0F5B3A] shadow-lg"
                />


                <div className="mt-5 flex items-center gap-2 text-green-700 font-semibold">

                  <CheckCircle2
                    size={20}
                  />

                  Uploaded Successfully

                </div>


              </div>


            ) : (

              <div className="rounded-2xl bg-red-50 p-5 flex gap-3 text-red-600">

                <AlertCircle
                  size={22}
                />

                <p>
                  No passport photograph uploaded.
                </p>

              </div>

            )}


          </div>




          {/* ID Card */}


          <div className="rounded-[28px] border border-gray-200 p-6">


            <div className="flex items-center gap-3 mb-6">


              <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

                <FileCheck
                  size={24}
                  className="text-[#0F5B3A]"
                />

              </div>


              <div>

                <h3 className="font-bold text-[#0A472D] text-lg">
                  Identification Document
                </h3>


                <p className="text-sm text-gray-500">
                  Government Issued Document
                </p>


              </div>


            </div>




            {idCard ? (


              <div>


                {idCard.type.startsWith("image/") ? (

                  <img
                    src={URL.createObjectURL(idCard)}
                    alt="ID Card Preview"
                    className="w-full max-w-sm rounded-[25px] border-4 border-[#0F5B3A] shadow-lg"
                  />

                ) : (


                  <div className="rounded-2xl bg-[#ECF8F2] p-8 text-center">

                    <FileCheck
                      size={50}
                      className="mx-auto text-[#0F5B3A]"
                    />

                    <p className="mt-4 font-semibold text-[#0A472D]">
                      PDF Document Uploaded
                    </p>

                  </div>


                )}



                <div className="mt-5 flex items-center gap-2 text-green-700 font-semibold">


                  <CheckCircle2
                    size={20}
                  />

                  Uploaded Successfully


                </div>


              </div>


            ) : (

              <div className="rounded-2xl bg-red-50 p-5 flex gap-3 text-red-600">

                <AlertCircle
                  size={22}
                />

                <p>
                  No identification document uploaded.
                </p>

              </div>

            )}



          </div>


        </div>




        {/* Security Notice */}


        <div className="mt-10 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex gap-4">


          <ShieldCheck
            size={26}
            className="text-[#0F5B3A] mt-1"
          />


          <div>


            <h4 className="font-bold text-[#0A472D]">
              Secure Document Handling
            </h4>


            <p className="text-gray-600 leading-7 mt-2">
              Your uploaded documents are securely stored and
              used only for subscription verification and
              property allocation records.
            </p>


          </div>


        </div>



      </div>


    </section>
  );
}


export default UploadPreview;