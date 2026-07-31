import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function SubscriberDetails() {
  const { id } = useParams();

  const [subscriber, setSubscriber] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      `${import.meta.env.VITE_API_URL}/subscribers/${id}`
    )
      .then((res) => res.json())
      .then((data) => {
        setSubscriber(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="p-8">
        Loading subscriber...
      </div>
    );
  }

  if (!subscriber) {
    return (
      <div className="p-8">
        Subscriber not found.
      </div>
    );
  }

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-3xl font-bold text-green-800">
            Subscriber Details
          </h1>

          <p className="text-gray-500">
            Complete application information
          </p>

        </div>

        <Link
          to="/admin/subscribers"
          className="bg-green-700 text-white px-5 py-3 rounded-xl"
        >
          Back
        </Link>

      </div>

      {/* PERSONAL INFORMATION */}

      <div className="bg-white rounded-3xl shadow p-8 mb-8">

        <h2 className="text-2xl font-bold text-green-700 mb-6">
          Personal Information
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <Info label="Full Name">
            {subscriber.personal.title}{" "}
            {subscriber.personal.firstName}{" "}
            {subscriber.personal.surname}
          </Info>

          <Info label="Email">
            {subscriber.personal.email}
          </Info>

          <Info label="Phone">
            {subscriber.personal.phone}
          </Info>

          <Info label="Gender">
            {subscriber.personal.gender}
          </Info>

          <Info label="Occupation">
            {subscriber.personal.occupation}
          </Info>

          <Info label="Address">
            {subscriber.personal.address}
          </Info>

        </div>

      </div>

      {/* PROPERTY */}

      <div className="bg-white rounded-3xl shadow p-8 mb-8">

        <h2 className="text-2xl font-bold text-green-700 mb-6">
          Property Details
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <Info label="Estate">
            {subscriber.property.estate}
          </Info>

          <Info label="Plot Size">
            {subscriber.property.plotSize}
          </Info>

          <Info label="Plots">
            {subscriber.property.plots}
          </Info>

          <Info label="Payment">
            {subscriber.property.payment}
          </Info>

          <Info label="Payment Plan">
            {subscriber.property.paymentPlan}
          </Info>

        </div>

      </div>

      {/* NEXT OF KIN */}

      <div className="bg-white rounded-3xl shadow p-8 mb-8">

        <h2 className="text-2xl font-bold text-green-700 mb-6">
          Next of Kin
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <Info label="Name">
            {subscriber.nextOfKin.fullName}
          </Info>

          <Info label="Relationship">
            {subscriber.nextOfKin.relationship}
          </Info>

          <Info label="Phone">
            {subscriber.nextOfKin.phone}
          </Info>

          <Info label="Email">
            {subscriber.nextOfKin.email}
          </Info>

          <Info label="Address">
            {subscriber.nextOfKin.address}
          </Info>

        </div>

      </div>

      {/* IDENTIFICATION */}

      <div className="bg-white rounded-3xl shadow p-8 mb-8">

        <h2 className="text-2xl font-bold text-green-700 mb-6">
          Identification
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div>

            <h3 className="font-bold mb-3">
              Passport
            </h3>

            <img
              src={subscriber.identification.passport}
              alt="passport"
              className="rounded-xl border"
            />

          </div>

          <div>

            <h3 className="font-bold mb-3">
              ID Card
            </h3>

            <img
              src={subscriber.identification.idCard}
              alt="id"
              className="rounded-xl border"
            />

          </div>

          <div>

            <h3 className="font-bold mb-3">
              Signature
            </h3>

            <img
              src={subscriber.signature}
              alt="signature"
              className="rounded-xl border"
            />

          </div>

        </div>

      </div>

      {/* STATUS */}

      <div className="bg-white rounded-3xl shadow p-8">

        <h2 className="text-2xl font-bold text-green-700 mb-5">
          Status
        </h2>

        <span className="px-5 py-3 rounded-full bg-yellow-100 text-yellow-700 font-bold">
          {subscriber.status}
        </span>

      </div>

    </div>
  );
}

function Info({ label, children }) {
  return (
    <div>

      <h3 className="font-semibold text-gray-500">
        {label}
      </h3>

      <p className="text-lg font-bold text-gray-800">
        {children || "-"}
      </p>

    </div>
  );
}

export default SubscriberDetails;