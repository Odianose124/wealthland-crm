function IDCardUpload({ formData, setFormData }) {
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
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        Upload Means of Identification
      </label>

      <input
        type="file"
        accept="image/*,.pdf"
        onChange={handleFileChange}
        className="w-full rounded-2xl border-2 border-dashed border-green-300 p-5 cursor-pointer"
      />

      {formData.identification.idCard && (
        <div className="mt-5">

          <img
            src={URL.createObjectURL(formData.identification.idCard)}
            alt="ID Card Preview"
            className="w-full max-w-md rounded-2xl border-2 border-green-700"
          />

        </div>
      )}

    </div>
  );
}

export default IDCardUpload;