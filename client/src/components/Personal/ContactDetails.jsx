function ContactDetails({ formData, setFormData }) {
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
  };

  return (
    <div className="mb-10">

      <label className="block mb-6 text-lg font-semibold text-green-800">
        Contact Details
      </label>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="block mb-2 font-medium">
            Phone Number
          </label>

          <input
            type="tel"
            value={formData.personal.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="08012345678"
            className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Email Address
          </label>

          <input
            type="email"
            value={formData.personal.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="example@email.com"
            className="w-full rounded-2xl border-2 border-gray-200 p-4 focus:border-green-700 focus:outline-none"
          />
        </div>

      </div>

    </div>
  );
}

export default ContactDetails;