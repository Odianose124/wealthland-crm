function PassportUpload({ formData, setFormData }) {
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
    <div className="mb-10">

      <label className="block mb-3 text-lg font-semibold text-green-800">
        Passport Photograph
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="w-full rounded-2xl border-2 border-dashed border-green-300 p-5 cursor-pointer"
      />

      {formData.identification.passport && (
        <div className="mt-5">

          <img
            src={URL.createObjectURL(formData.identification.passport)}
            alt="Passport Preview"
            className="w-40 h-40 rounded-2xl object-cover border-2 border-green-700"
          />

        </div>
      )}

    </div>
  );
}

export default PassportUpload;