import { useRef, useEffect } from "react";
import SignatureCanvas from "react-signature-canvas";

import {
  PenLine,
  Trash2,
  Save,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";


function SignaturePad({
  formData,
  setFormData,
}) {

  const sigCanvas = useRef(null);


  useEffect(() => {

    const canvas = sigCanvas.current?._canvas;

    if (!canvas) return;


    const resizeCanvas = () => {

      const ratio =
        Math.max(
          window.devicePixelRatio || 1,
          1
        );


      canvas.width =
        canvas.offsetWidth * ratio;


      canvas.height =
        canvas.offsetHeight * ratio;


      canvas
        .getContext("2d")
        .scale(ratio, ratio);

    };


    resizeCanvas();


    window.addEventListener(
      "resize",
      resizeCanvas
    );


    return () =>
      window.removeEventListener(
        "resize",
        resizeCanvas
      );


  }, []);



  const saveSignature = () => {

    if (!sigCanvas.current) return;


    const canvas =
      sigCanvas.current.getCanvas();


    const signature =
      canvas.toDataURL("image/png");


    setFormData((prev) => ({
      ...prev,
      signature,
    }));

  };



  const clearSignature = () => {

    if (!sigCanvas.current)
      return;


    sigCanvas.current.clear();


    setFormData((prev) => ({
      ...prev,
      signature: null,
    }));

  };



  return (

    <section className="space-y-6">


      {/* Header */}

      <div>


        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Agreement
        </p>


        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Digital Signature
        </h2>


        <p className="text-gray-500 mt-3 leading-7 max-w-3xl">
          Sign below to confirm that the information provided
          in this subscription form is accurate and that you
          agree to the terms and conditions.
        </p>


      </div>




      {/* Signature Card */}


      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">


        <div className="flex items-center gap-3 mb-8">


          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <PenLine
              size={24}
              className="text-[#0F5B3A]"
            />

          </div>


          <div>

            <h3 className="font-bold text-[#0A472D] text-lg">
              Draw Your Signature
            </h3>

            <p className="text-gray-500 text-sm">
              Use your mouse, stylus or touchscreen.
            </p>

          </div>


        </div>





        {/* Canvas */}


        <div className="rounded-[25px] border-2 border-dashed border-[#0F5B3A] bg-[#FAFCFA] p-4">


          <SignatureCanvas

            ref={sigCanvas}

            penColor="#0A472D"

            canvasProps={{
              className:
                "w-full h-72 rounded-2xl bg-white border border-gray-200",
            }}

          />


        </div>





        {/* Buttons */}


        <div className="flex flex-col sm:flex-row gap-4 mt-8">


          <button

            type="button"

            onClick={clearSignature}

            className="
            flex items-center justify-center gap-2
            px-7 py-4 rounded-2xl
            bg-red-50 text-red-600
            border border-red-200
            font-semibold
            hover:bg-red-100 transition
            "

          >

            <Trash2 size={20}/>

            Clear Signature

          </button>





          <button

            type="button"

            onClick={saveSignature}

            className="
            flex items-center justify-center gap-2
            px-7 py-4 rounded-2xl
            bg-[#0F5B3A]
            text-white
            font-semibold
            hover:bg-[#0A472D]
            transition
            shadow-lg
            "

          >

            <Save size={20}/>

            Save Signature

          </button>



        </div>





        {/* Signature Preview */}


        {formData.signature && (

          <div className="mt-8 rounded-2xl bg-[#ECF8F2] border border-green-100 p-6">


            <div className="flex items-center gap-3 mb-4">


              <CheckCircle2
                size={24}
                className="text-green-600"
              />


              <h4 className="font-bold text-[#0A472D]">
                Signature Saved Successfully
              </h4>


            </div>



            <img

              src={formData.signature}

              alt="Saved Signature"

              className="
              max-w-md
              h-32
              object-contain
              bg-white
              rounded-xl
              border
              p-3
              "

            />


          </div>

        )}






        {/* Security */}


        <div className="mt-8 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex gap-4">


          <ShieldCheck
            size={25}
            className="text-[#0F5B3A] mt-1"
          />


          <div>


            <h4 className="font-bold text-[#0A472D]">
              Electronic Agreement
            </h4>


            <p className="text-gray-600 mt-2 leading-7">

              Your digital signature will be attached to your
              subscription records and used as confirmation
              of your application.

            </p>


          </div>


        </div>



      </div>


    </section>

  );

}


export default SignaturePad;