import { MapPin, CheckCircle2 } from "lucide-react";

function EstateCard({
  estate,
  formData,
  selected,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={`overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 border bg-white ${
        selected
          ? "border-green-700 shadow-xl ring-2 ring-green-100"
          : "border-gray-200 hover:border-green-700 hover:shadow-lg"
      }`}
    >
      {/* Top Section */}

      <div className="relative">

        {/* Smaller Image */}

        <img
          src={estate.image}
          alt={estate.name}
          className="w-full h-32 md:h-40 object-cover"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>

        {/* Status */}

        <div className="absolute top-3 right-3">

          <span className="bg-green-700 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
            {estate.status}
          </span>

        </div>

        {/* Selected */}

        {selected && (

          <div className="absolute top-3 left-3">

            <div className="bg-white rounded-full p-1 shadow">

              <CheckCircle2
                size={20}
                className="text-green-700"
              />

            </div>

          </div>

        )}

      </div>

      {/* Content */}

      <div className="p-5">

        {/* Estate Name */}

        <h3 className="text-xl md:text-2xl font-extrabold text-[#0F5B3A] leading-tight">
          {estate.name}
        </h3>

        {/* Location */}

        <div className="flex items-center gap-2 mt-2 text-gray-500">

          <MapPin size={16} />

          <span className="text-sm">
            {estate.location}
          </span>

        </div>

        {/* Type */}

        <div className="mt-3">

          <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 border border-green-100">
            {estate.type}
          </span>

        </div>

        {/* Divider */}

        <div className="border-t border-gray-100 my-5"></div>

        {/* Details */}

        <div className="flex justify-between items-center">

          <div>

            <p className="text-xs uppercase tracking-wide text-gray-400">
              Plot Size
            </p>

           <h4 className="mt-1 text-lg font-bold text-[#0F5B3A]">
  {selected && formData.property.plotSize
    ? formData.property.plotSize
    : estate.size}
</h4>

          </div>

          <div className="text-right">

            <p className="text-xs uppercase tracking-wide text-gray-400">
              Starting From
            </p>

            <h4 className="mt-1 text-xl font-extrabold text-[#C8A64A]">
              ₦1,500,000
            </h4>

          </div>

        </div>

        {/* Button */}

        <button
          type="button"
          className={`mt-6 w-full rounded-xl py-3 font-semibold transition-all duration-300 ${
            selected
              ? "bg-green-700 text-white"
              : "bg-gray-100 text-green-700 hover:bg-green-700 hover:text-white"
          }`}
        >
          {selected ? "✓ Estate Selected" : "Select Estate"}
        </button>

      </div>

    </div>
  );
}

export default EstateCard;