import { useEffect, useState } from "react";

import StatCard from "./StatCard";

function Dashboard() {
  const [stats, setStats] = useState({
    totalSubscribers: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  const [recentSubscribers, setRecentSubscribers] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/dashboard`
      );

      const data = await response.json();

      if (data.success) {
        setStats(data.stats);
        setRecentSubscribers(data.recentSubscribers);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>

      <div className="grid grid-cols-4 gap-6">

        <StatCard
          title="Subscribers"
          value={stats.totalSubscribers}
          color="bg-green-700"
        />

        <StatCard
          title="Pending"
          value={stats.pending}
          color="bg-yellow-500"
        />

        <StatCard
          title="Approved"
          value={stats.approved}
          color="bg-blue-600"
        />

        <StatCard
          title="Rejected"
          value={stats.rejected}
          color="bg-red-600"
        />

      </div>

      <div className="bg-white rounded-2xl shadow mt-10">

        <div className="p-6 border-b">

          <h2 className="text-2xl font-bold">
            Recent Applications
          </h2>

        </div>

        <table className="w-full">

          <thead>

            <tr className="bg-gray-100">

              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Estate</th>
              <th className="text-left p-4">Phone</th>
              <th className="text-left p-4">Status</th>

            </tr>

          </thead>

          <tbody>

            {recentSubscribers.map((subscriber) => (

              <tr
                key={subscriber._id}
                className="border-t"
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

export default Dashboard;