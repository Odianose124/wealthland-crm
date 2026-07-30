import { useRef } from "react";
import SignatureCanvas from "react-signature-canvas";
import { useEffect } from "react";

function SignaturePad({ formData, setFormData }) {
  const sigCanvas = useRef(null);

  useEffect(() => {
  const canvas = sigCanvas.current?._canvas;

  if (canvas) {
    const resizeCanvas = () => {
      const ratio = Math.max(window.devicePixelRatio || 1, 1);

      canvas.width = canvas.offsetWidth * ratio;
      canvas.height = canvas.offsetHeight * ratio;

      canvas.getContext("2d").scale(ratio, ratio);
    };

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    return () =>
      window.removeEventListener("resize", resizeCanvas);
  }
}, []);

 const saveSignature = () => {
  if (!sigCanvas.current) return;

  const canvas = sigCanvas.current.getCanvas();

  const signature = canvas.toDataURL("image/png");

  setFormData((prev) => ({
    ...prev,
    signature,
  }));
};

  const clearSignature = () => {
    sigCanvas.current.clear();

    setFormData((prev) => ({
      ...prev,
      signature: null,
    }));
  };

  return (
    <div className="mb-10">

      <label className="block mb-4 text-lg font-semibold text-green-800">
        Digital Signature
      </label>

      <div className="border-2 border-dashed border-green-300 rounded-3xl p-4 bg-white">

       <SignatureCanvas
  ref={sigCanvas}
  penColor="black"
  canvasProps={{
    className:
      "w-full h-64 rounded-2xl border border-gray-200",
  }}
/>

      </div>


      <div className="flex gap-4 mt-5">

        <button
          type="button"
          onClick={clearSignature}
          className="px-6 py-3 rounded-xl bg-red-500 text-white font-semibold"
        >
          Clear
        </button>


        <button
          type="button"
          onClick={saveSignature}
          className="px-6 py-3 rounded-xl bg-green-700 text-white font-semibold"
        >
          Save Signature
        </button>

      </div>

    </div>
  );
}

export default SignaturePad;