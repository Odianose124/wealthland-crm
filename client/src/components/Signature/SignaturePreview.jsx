function SignaturePreview({ formData }) {
  return (
    <div className="mb-10 bg-green-50 border border-green-200 rounded-3xl p-6">

      <h2 className="text-2xl font-bold text-green-800 mb-5">
        Signature Preview
      </h2>

      {formData.signature ? (
        <div className="bg-white rounded-2xl border-2 border-green-200 p-4">

          <img
            src={formData.signature}
            alt="Digital Signature"
            className="max-w-full h-40 object-contain"
          />

        </div>
      ) : (
        <p className="text-gray-500">
          No signature added yet.
        </p>
      )}

    </div>
  );
}

export default SignaturePreview;