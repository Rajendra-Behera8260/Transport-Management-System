import { 
  FaRoute, 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaMapMarkerAlt 
} from "react-icons/fa";

export default function Routes() {
  const routes = [
    {
      id: 1,
      source: "Bhubaneswar",
      destination: "Cuttack",
      distance: "30 km",
      duration: "45 mins",
      status: "Active",
    },
    {
      id: 2,
      source: "Bhubaneswar",
      destination: "Puri",
      distance: "65 km",
      duration: "1 hr 30 mins",
      status: "Active",
    },
    {
      id: 3,
      source: "Cuttack",
      destination: "Sambalpur",
      distance: "280 km",
      duration: "5 hrs",
      status: "Inactive",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <FaRoute className="text-purple-600" />
          Routes Management
        </h1>

        <button className="bg-purple-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-purple-700 transition">
          <FaPlus /> Add Route
        </button>
      </div>

      {/* Routes Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="py-3 px-4">Source</th>
                <th className="py-3 px-4">Destination</th>
                <th className="py-3 px-4">Distance</th>
                <th className="py-3 px-4">Estimated Time</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {routes.map((route) => (
                <tr
                  key={route.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-3 px-4 flex items-center gap-2">
                    <FaMapMarkerAlt className="text-green-600" />
                    {route.source}
                  </td>

                  <td className="py-3 px-4 flex items-center gap-2">
                    <FaMapMarkerAlt className="text-red-600" />
                    {route.destination}
                  </td>

                  <td className="py-3 px-4">{route.distance}</td>
                  <td className="py-3 px-4">{route.duration}</td>

                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        route.status === "Active"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {route.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 flex gap-3">
                    <button className="text-blue-600 hover:text-blue-800">
                      <FaEdit />
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}