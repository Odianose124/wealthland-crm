import {
  PenLine,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";


function SignaturePreview({
  formData,
}) {

  return (

    <section className="space-y-6">


      {/* Header */}

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Agreement Verification
        </p>


        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Signature Preview
        </h2>


        <p className="text-gray-500 mt-3 leading-7 max-w-3xl">
          Review your digital signature before submitting your
          subscription application.
        </p>


      </div>




      {/* Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">


        {formData.signature ? (

          <>


            {/* Signature Box */}

            <div className="rounded-[25px] border-2 border-green-100 bg-[#FAFCFA] p-8">


              <div className="flex items-center gap-3 mb-6">


                <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">


                  <PenLine
                    size={24}
                    className="text-[#0F5B3A]"
                  />


                </div>



                <div>

                  <h3 className="font-bold text-[#0A472D] text-lg">
                    Digital Signature
                  </h3>


                  <p className="text-sm text-gray-500">
                    Attached to your subscription record
                  </p>


                </div>


              </div>





              <div className="bg-white rounded-3xl border border-gray-200 p-6 flex justify-center">


                <img
                  src={formData.signature}
                  alt="Digital Signature"
                  className="
                  max-w-full
                  h-48
                  object-contain
                  "
                />


              </div>



              <div className="mt-6 flex items-center gap-3 text-green-700 font-semibold">


                <CheckCircle2
                  size={22}
                />


                Signature Verified Successfully


              </div>


            </div>





            {/* Security */}

            <div className="mt-8 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex gap-4">


              <ShieldCheck
                size={25}
                className="text-[#0F5B3A] mt-1"
              />


              <div>


                <h4 className="font-bold text-[#0A472D]">
                  Legal Confirmation
                </h4>


                <p className="text-gray-600 leading-7 mt-2">
                  This signature confirms that the information
                  provided in this subscription form is correct
                  and submitted voluntarily.
                </p>


              </div>


            </div>


          </>


        ) : (


          <div className="rounded-2xl bg-red-50 border border-red-100 p-6 flex gap-4">


            <AlertCircle
              size={25}
              className="text-red-500 mt-1"
            />


            <div>


              <h4 className="font-bold text-red-700">
                No Signature Available
              </h4>


              <p className="text-red-600 mt-2 leading-7">
                Please provide your digital signature before
                completing your subscription.
              </p>


            </div>


          </div>


        )}


      </div>


    </section>

  );
}


export default SignaturePreview;