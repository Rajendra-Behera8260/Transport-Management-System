import { FaTruck, FaPlus, FaEdit, FaTrash } from "react-icons/fa";

export default function Vehicles() {
  const vehicles = [
    {
      id: 1,
      number: "OD-02-AB-1234",
      type: "Truck",
      capacity: "15 Tons",
      status: "Active",
    },
    {
      id: 2,
      number: "OD-05-CD-5678",
      type: "Mini Truck",
      capacity: "5 Tons",
      status: "In Maintenance",
    },
    {
      id: 3,
      number: "OD-10-EF-7890",
      type: "Bus",
      capacity: "50 Seats",
      status: "Active",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <FaTruck className="text-blue-600" />
          Vehicles Management
        </h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-700 transition">
          <FaPlus /> Add Vehicle
        </button>
      </div>

      {/* Vehicles Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="py-3 px-4">Vehicle Number</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Capacity</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {vehicles.map((vehicle) => (
                <tr
                  key={vehicle.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-3 px-4 font-medium">
                    {vehicle.number}
                  </td>
                  <td className="py-3 px-4">{vehicle.type}</td>
                  <td className="py-3 px-4">{vehicle.capacity}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        vehicle.status === "Active"
                          ? "bg-green-100 text-green-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {vehicle.status}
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