export default function DashboardHome() {
  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome to Transport Management System 🚚
        </h1>
        <p className="text-gray-600">
          Manage your fleet, drivers, routes, and bookings efficiently.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-gray-500">Total Vehicles</h3>
          <p className="text-2xl font-bold text-blue-600 mt-2">120</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-gray-500">Active Drivers</h3>
          <p className="text-2xl font-bold text-green-600 mt-2">85</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-gray-500">Routes</h3>
          <p className="text-2xl font-bold text-purple-600 mt-2">45</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-gray-500">Bookings</h3>
          <p className="text-2xl font-bold text-red-600 mt-2">320</p>
        </div>

      </div>
    </>
  );
}