import {
  MapPin,
  Ruler,
  BadgeCheck,
  Building2,
  ArrowRight,
} from "lucide-react";

function EstateCard({
  estate,
  selected,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={`group overflow-hidden rounded-[32px] cursor-pointer border transition-all duration-500
      ${
        selected
          ? "border-[#0F5B3A] shadow-2xl scale-[1.02]"
          : "border-gray-200 bg-white hover:-translate-y-2 hover:shadow-2xl hover:border-[#0F5B3A]"
      }`}
    >
      {/* Image */}

      <div className="relative h-72 overflow-hidden">

        <img
          src={estate.image}
          alt={estate.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Status */}

        <div className="absolute top-5 right-5">

          <span
            className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase backdrop-blur-md
            ${
              selected
                ? "bg-[#0F5B3A] text-white"
                : "bg-white/90 text-[#0F5B3A]"
            }`}
          >
            {estate.status}
          </span>

        </div>

        {/* Selected */}

        {selected && (

          <div className="absolute top-5 left-5">

            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-lg">

              <BadgeCheck
                size={18}
                className="text-[#0F5B3A]"
              />

              <span className="text-sm font-bold text-[#0F5B3A]">
                Selected
              </span>

            </div>

          </div>

        )}

        {/* Bottom */}

        <div className="absolute bottom-0 left-0 right-0 p-7 text-white">

          <h2 className="text-3xl font-extrabold leading-tight">
            {estate.name}
          </h2>

          <div className="flex items-center gap-2 mt-3 text-green-100">

            <MapPin size={17} />

            <span className="text-sm font-medium">
              {estate.location}
            </span>

          </div>

        </div>

      </div>

      {/* Content */}

      <div className="p-7 bg-white">

        {/* Type */}

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-2xl bg-[#ECF8F2] flex items-center justify-center">

            <Building2
              size={22}
              className="text-[#0F5B3A]"
            />

          </div>

          <div>

            <p className="text-xs uppercase tracking-widest text-gray-400">
              Property Type
            </p>

            <h3 className="font-bold text-[#0A472D]">
              {estate.type}
            </h3>

          </div>

        </div>

        {/* Statistics */}

        <div className="grid grid-cols-2 gap-4 mt-8">

          <div className="rounded-2xl bg-[#F8FBF9] p-5">

            <div className="flex items-center gap-2 text-[#0F5B3A]">

              <Ruler size={18} />

              <span className="text-sm font-semibold">
                Plot Size
              </span>

            </div>

            <h4 className="mt-3 text-xl font-extrabold text-[#0A472D]">
              {estate.size}
            </h4>

          </div>

          <div className="rounded-2xl bg-[#FFF9EC] p-5">

            <p className="text-sm font-semibold text-[#9A6B00]">
              Starting From
            </p>

            <h4 className="mt-3 text-xl font-extrabold text-[#C48A00]">
              {estate.price}
            </h4>

          </div>

        </div>

        {/* Button */}

        <button
          type="button"
          className={`mt-8 w-full rounded-2xl py-4 font-bold flex items-center justify-center gap-3 transition-all duration-300
          ${
            selected
              ? "bg-gradient-to-r from-[#0F5B3A] to-[#0A472D] text-white shadow-lg"
              : "bg-[#F3F5F4] text-[#0F5B3A] hover:bg-[#0F5B3A] hover:text-white"
          }`}
        >
          {selected ? (
            <>
              <BadgeCheck size={20} />
              Estate Selected
            </>
          ) : (
            <>
              Select Estate
              <ArrowRight size={18} />
            </>
          )}
        </button>

      </div>

    </div>
  );
}

export default EstateCard;