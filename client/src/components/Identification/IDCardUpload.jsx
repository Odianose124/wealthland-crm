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
    <section className="space-y-3">

      {/* Heading */}

      <div>

        <p className="uppercase tracking-[0.15em] text-[9px] font-semibold text-[#0F5B3A]">
          IDENTIFICATION
        </p>

        <div className="h-5"></div>

        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A472D]">
          Upload Means of Identification
        </p>

      </div>

      {/* Card */}

      <div className="bg-white rounded-xl border border-gray-200 p-3">

        <div
          onClick={() => fileInput.current.click()}
          className="cursor-pointer rounded-xl border-2 border-dashed border-[#0F5B3A] bg-[#F7FCF8] py-5 px-3 hover:bg-[#ECF8F2] transition"
        >

          <div className="flex flex-col items-center text-center">

            <div className="w-12 h-12 rounded-full bg-[#ECF8F2] flex items-center justify-center">

              <UploadCloud
                size={22}
                className="text-[#0F5B3A]"
              />

            </div>

            <h3 className="mt-3 text-[11px] font-bold text-[#0A472D]">
              Click to Upload
            </h3>

            <p className="mt-1 text-[9px] text-gray-500 leading-4 max-w-[180px]">
              JPG, PNG or PDF
            </p>

            <div className="mt-3 rounded-lg bg-[#0F5B3A] px-3 py-2 text-[10px] font-semibold text-white">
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

          <div className="mt-3 rounded-xl border border-green-200 bg-[#ECF8F2] p-3 flex justify-between items-center">

            <div className="flex items-center gap-2">

              <FileText
                size={18}
                className="text-[#0F5B3A]"
              />

              <div>

                <p className="text-[10px] font-bold text-[#0A472D]">
                  {formData.identification.idCard.name}
                </p>

                <p className="text-[9px] text-gray-500">
                  Uploaded successfully
                </p>

              </div>

            </div>

            <CheckCircle2
              size={18}
              className="text-green-600"
            />

          </div>

        )}

        {/* Preview */}

        {formData.identification.idCard &&
          formData.identification.idCard.type.startsWith("image/") && (

            <div className="mt-3 flex justify-center">

              <img
                src={URL.createObjectURL(formData.identification.idCard)}
                alt="Preview"
                className="w-32 h-32 rounded-xl border border-gray-200 object-cover"
              />

            </div>

        )}

        {/* Footer */}

        <div className="mt-3 pt-2 border-t border-gray-100 flex justify-between items-center">

          <div className="flex items-center gap-1">

            <ShieldCheck
              size={12}
              className="text-[#0F5B3A]"
            />

            <span className="text-[9px] text-gray-500">
              JPG, PNG & PDF
            </span>

          </div>

          <span className="text-[9px] font-semibold text-[#0F5B3A]">
            Required
          </span>

        </div>

      </div>

    </section>
  );
}

export default IDCardUpload;