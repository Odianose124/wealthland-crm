import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Subscribers() {
    const navigate = useNavigate();
  const [subscribers, setSubscribers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const fetchSubscribers = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/subscribers`
      );

      const data = await response.json();

      if (data.success) {
        setSubscribers(data.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const filteredSubscribers = subscribers.filter((subscriber) => {
    const fullName =
      `${subscriber.personal.firstName} ${subscriber.personal.surname}`.toLowerCase();

    return (
      fullName.includes(search.toLowerCase()) ||
      subscriber.personal.phone
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      subscriber.property.estate
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );
  });

  return (
    <div>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold text-green-900">
          Subscribers
        </h1>

        <input
          type="text"
          placeholder="Search subscriber..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-xl px-4 py-3 w-80"
        />

      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead>

            <tr className="bg-green-800 text-white">

              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Estate</th>
              <th className="p-4 text-left">Phone</th>
              <th className="p-4 text-left">Status</th>

            </tr>

          </thead>

          <tbody>

            {filteredSubscribers.map((subscriber) => (

              <tr
  key={subscriber._id}
  onClick={() =>
    navigate(
      `/admin/subscribers/${subscriber._id}`
    )
  }
  className="border-b hover:bg-green-50 cursor-pointer transition"
>

                <td className="p-4">
                  {subscriber.personal.firstName}{" "}
                  {subscriber.personal.surname}
                </td>

                <td className="p-4">
                  {subscriber.property.estate}
                </td>

                <td className="p-4">
                  {subscriber.personal.phone}
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm ${
                      subscriber.status === "Approved"
                        ? "bg-green-600"
                        : subscriber.status === "Rejected"
                        ? "bg-red-600"
                        : "bg-yellow-500"
                    }`}
                  >
                    {subscriber.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Subscribers;