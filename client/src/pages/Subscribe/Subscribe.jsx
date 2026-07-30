import Navbar from "../../components/Navbar/Navbar";
import MultiStepForm from "../../components/Form/MultiStepForm";

function Subscribe() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 pt-32 pb-20">

        <div className="max-w-5xl mx-auto px-5">

          <MultiStepForm />

        </div>

      </div>
    </>
  );
}

export default Subscribe;