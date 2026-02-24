import { FaUserTie, FaPlus, FaEdit, FaTrash, FaPhone } from "react-icons/fa";

export default function Drivers() {
  const drivers = [
    {
      id: 1,
      name: "Rahul Kumar",
      license: "DL-123456789",
      phone: "+91 9876543210",
      vehicle: "OD-02-AB-1234",
      status: "Available",
    },
    {
      id: 2,
      name: "Amit Das",
      license: "DL-987654321",
      phone: "+91 9123456780",
      vehicle: "OD-05-CD-5678",
      status: "On Trip",
    },
    {
      id: 3,
      name: "Ramesh Nayak",
      license: "DL-456789123",
      phone: "+91 9988776655",
      vehicle: "OD-10-EF-7890",
      status: "Unavailable",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <FaUserTie className="text-blue-600" />
          Drivers Management
        </h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-700 transition">
          <FaPlus /> Add Driver
        </button>
      </div>

      {/* Drivers Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="py-3 px-4">Driver Name</th>
                <th className="py-3 px-4">License No.</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Assigned Vehicle</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {drivers.map((driver) => (
                <tr
                  key={driver.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-3 px-4 font-medium">
                    {driver.name}
                  </td>
                  <td className="py-3 px-4">{driver.license}</td>
                  <td className="py-3 px-4 flex items-center gap-2">
                    <FaPhone className="text-gray-500" />
                    {driver.phone}
                  </td>
                  <td className="py-3 px-4">{driver.vehicle}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        driver.status === "Available"
                          ? "bg-green-100 text-green-600"
                          : driver.status === "On Trip"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {driver.status}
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