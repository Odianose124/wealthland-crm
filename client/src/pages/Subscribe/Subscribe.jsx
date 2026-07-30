import Navbar from "../../components/Navbar/Navbar";
import Slideshow from "../../components/Slideshow/Slideshow";
import Button from "../../components/ui/Button";
import PropertyStep from "../../components/Form/Steps/PropertyStep";
import MultiStepForm from "../../components/Form/MultiStepForm";

function Subscribe() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative h-screen">
        <Slideshow />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="max-w-3xl text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold">
              Property Subscription Portal
            </h1>

            <p className="mt-6 text-lg">
              Complete your property subscription in a few minutes.
            </p>

            <div className="mt-8">
              <a href="#form">
                <Button className="max-w-xs mx-auto">
                  Start Application
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="form" className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-green-800">
            Step 1 - Property Details
          </h2>

          <div className="w-full h-2 bg-gray-200 rounded-full mt-6">
            <div className="w-1/7 h-full bg-green-700 rounded-full"></div>
          </div>

          <MultiStepForm />

        </div>
      </section>
    </>
  );
}

export default Subscribe;