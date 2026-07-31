import { useRef } from "react";
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

function IDCardUpload({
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
        idCard: file,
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
          Upload Means of Identification
        </h2>

        <p className="text-gray-500 mt-3 leading-7 max-w-3xl">
          Upload a clear copy of your National ID Card,
          International Passport, Driver's Licence or
          Voter's Card.
        </p>

      </div>

      {/* Upload Card */}

      <div className="bg-white rounded-[30px] border border-gray-200 shadow-xl p-8">

        <div
          onClick={() => fileInput.current.click()}
          className="cursor-pointer rounded-[28px] border-2 border-dashed border-[#0F5B3A] bg-[#F7FCF8] p-12 transition hover:bg-[#ECF8F2]"
        >

          <div className="flex flex-col items-center text-center">

            <div className="w-20 h-20 rounded-full bg-[#ECF8F2] flex items-center justify-center">

              <UploadCloud
                size={40}
                className="text-[#0F5B3A]"
              />

            </div>

            <h3 className="mt-6 text-2xl font-bold text-[#0A472D]">
              Click to Upload
            </h3>

            <p className="mt-3 text-gray-500 max-w-md leading-7">
              Drag & drop your identification here or click
              to browse your device.
            </p>

            <div className="mt-6 inline-flex rounded-full bg-[#0F5B3A] px-6 py-3 text-white font-semibold">
              Browse Files
            </div>

          </div>

        </div>

        <input
          ref={fileInput}
          type="file"
          accept="image/*,.pdf"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Selected File */}

        {formData.identification.idCard && (

          <div className="mt-8 rounded-2xl border border-green-200 bg-[#ECF8F2] p-5 flex items-center justify-between">

            <div className="flex items-center gap-4">

              <FileText
                className="text-[#0F5B3A]"
                size={28}
              />

              <div>

                <h4 className="font-bold text-[#0A472D]">
                  {formData.identification.idCard.name}
                </h4>

                <p className="text-sm text-gray-600">
                  File selected successfully
                </p>

              </div>

            </div>

            <CheckCircle2
              className="text-green-600"
              size={30}
            />

          </div>

        )}

        {/* Image Preview */}

        {formData.identification.idCard &&
          formData.identification.idCard.type.startsWith("image/") && (

            <div className="mt-8">

              <img
                src={URL.createObjectURL(
                  formData.identification.idCard
                )}
                alt="ID Preview"
                className="rounded-3xl border border-gray-200 shadow-lg max-h-[420px] object-cover"
              />

            </div>

        )}

        {/* Footer */}

        <div className="mt-8 rounded-2xl bg-[#ECF8F2] border border-green-100 p-5 flex gap-4">

          <ShieldCheck
            className="text-[#0F5B3A] mt-1"
            size={24}
          />

          <div>

            <h4 className="font-bold text-[#0A472D]">
              Secure Upload
            </h4>

            <p className="text-gray-600 mt-2 leading-7">
              Your document is securely encrypted and stored.
              Accepted formats are JPG, PNG and PDF.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default IDCardUpload;