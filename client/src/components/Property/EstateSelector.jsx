import EstateCard from "../Form/EstateCard";
import estates from "../../data/estates";

function EstateSelector({ formData, setFormData }) {
  const handleSelect = (estateName) => {
    setFormData((prev) => ({
      ...prev,
      property: {
        ...prev.property,
        estate: estateName,
      },
    }));
  };

  return (
    <section className="space-y-6">

      <div>

        <p className="uppercase tracking-[0.2em] text-sm font-bold text-[#0F5B3A]">
          Property Selection
        </p>

        <h2 className="text-3xl font-extrabold text-[#0A472D] mt-2">
          Choose an Estate
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl leading-7">
          Select the estate where you would like to own land.
          Every estate has been carefully planned to provide
          excellent investment opportunities and long-term value.
        </p>

      </div>

      <div className="grid gap-8 md:grid-cols-2">

        {estates.map((estate) => (
          <EstateCard
            key={estate.id}
            estate={estate}
            formData={formData}
            selected={formData.property.estate === estate.name}
            onClick={() => handleSelect(estate.name)}
          />
        ))}

      </div>

    </section>
  );
}

export default EstateSelector;