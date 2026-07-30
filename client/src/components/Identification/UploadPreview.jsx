function UploadPreview({ formData }) {
  return (
    <div className="mb-10 bg-green-50 border border-green-200 rounded-3xl p-6">

      <h2 className="text-2xl font-bold text-green-800 mb-6">
        Upload Summary
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        <div>
          <h3 className="font-semibold mb-3">
            Passport Photo
          </h3>

          {formData.identification.passport ? (
            <img
              src={URL.createObjectURL(formData.identification.passport)}
              alt="Passport"
              className="w-40 h-40 object-cover rounded-2xl border-2 border-green-700"
            />
          ) : (
            <p className="text-gray-500">
              No passport uploaded
            </p>
          )}
        </div>

        <div>
          <h3 className="font-semibold mb-3">
            Identification Card
          </h3>

          {formData.identification.idCard ? (
            <img
              src={URL.createObjectURL(formData.identification.idCard)}
              alt="ID Card"
              className="w-full max-w-sm rounded-2xl border-2 border-green-700"
            />
          ) : (
            <p className="text-gray-500">
              No ID uploaded
            </p>
          )}
        </div>

      </div>

    </div>
  );
}

export default UploadPreview;