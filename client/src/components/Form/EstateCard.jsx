function EstateCard({ estate, selected, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`overflow-hidden rounded-3xl cursor-pointer transition-all duration-300 border-2 ${
        selected
          ? "border-green-700 shadow-2xl scale-[1.02]"
          : "border-gray-200 hover:border-green-700 hover:shadow-xl"
      }`}
    >
      {/* Estate Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={estate.image}
          alt={estate.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />

        <div className="absolute top-4 right-4">
          <span className="bg-green-700 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {estate.status}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 bg-white">

        <h3 className="text-2xl font-bold text-green-800">
          {estate.name}
        </h3>

        <p className="mt-2 text-gray-600">
          📍 {estate.location}
        </p>

        <p className="mt-2 text-gray-500">
          {estate.type}
        </p>

        <div className="flex justify-between items-center mt-6">

          <div>
            <p className="text-sm text-gray-500">
              Plot Size
            </p>

            <h4 className="font-bold text-green-800">
              {estate.size}
            </h4>
          </div>

          <div className="text-right">
            <p className="text-sm text-gray-500">
              Starting From
            </p>

            <h4 className="font-bold text-yellow-600">
              {estate.price}
            </h4>
          </div>

        </div>

        <button
          className={`mt-8 w-full py-4 rounded-xl font-semibold transition ${
            selected
              ? "bg-green-700 text-white"
              : "bg-gray-100 hover:bg-green-700 hover:text-white"
          }`}
        >
          {selected ? "Selected ✓" : "Select Estate"}
        </button>

      </div>
    </div>
  );
}

export default EstateCard;