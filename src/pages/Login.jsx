// import React, {  useState } from 'react'
// import { Link, Navigate, useNavigate } from 'react-router-dom';
// import { toast, ToastContainer } from 'react-toastify';
// import "react-toastify/dist/ReactToastify.css";

// const Login = () => {

//   const navigate = useNavigate();



//   const [loginData, setloginData] = useState({
//     email: "",
//     password: "",
//   })

//   const handleChange = (e) => {

//     setloginData({ ...loginData, [e.target.name]: e.target.value });


//   }

//   // const [rememberMe, setRememberMe] = useState(false)

//   // useEffect(() => {
//   //   const savedmail = localStorage.getItem("rememberemail")

//   //   if (savedmail) {
//   //     setloginData((prev) => ({ ...prev, email: savedmail }));
//   //     setRememberMe(true);
//   //   }
//   // }, [])



//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const { email, password } = loginData;

  

//       // if (rememberMe) {
//       //   localStorage.getItem("rememberemail", email);

//       // }
//       // else {
//       //  localStorage.removeItem("remeberemail")
//       //  }
    



//     if (!email && !password) {
//       toast.error(" All field are required 🚨");
//       return;
//     }
//     if (!email) {
//       toast.error("email is required 🚨");
//       return;
//     }
//     if (!password) {
//       toast.error("password is required 🚨");
//       return;
//     }

//     if (password.length <= 4) {
//       toast.error("password should be  atleast 4 characters 🚨 ");
//       return;
//     }

//     toast.success("Login Sucsessfully ");

//     setTimeout(() => {
//       navigate('/');
//     }, 2000);


//   }







//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">

//       <ToastContainer position="top-center
//       " autoClose={2000} />

//       <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-xl p-8">
//         <h2 className="text-3xl font-bold text-white text-center mb-2">
//           Transport Management
//         </h2>
//         <p className="text-white/80 text-center mb-6">
//           Login to your account
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="email"
//             name="email"
//             placeholder="Email Address"
//             value={loginData.email}
//             onChange={handleChange}

//             className="w-full px-4 py-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={loginData.password}
//             onChange={handleChange}

//             className="w-full px-4 py-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           />

//           {/* Remember Me & Forgot Password */}
//           <div className="flex items-center justify-between text-sm text-white">
//             <label className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 // checked={rememberMe}
//                 // onChange={() => setRememberMe(!rememberMe)}

//                 className="accent-indigo-600"
//               />
//               Remember me
//             </label>

//             <button
//               type="button"

//               className="hover:underline"
//             >
//               Forgot password?
//             </button>
//           </div>

//           <button
//             type="submit"
//             className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all duration-300"
//           >
//             Login
//           </button>
//         </form>

//         <p className="text-white text-sm text-center mt-6">
//           Don’t have an account?{" "}
//           <Link
//             to="/signup"
//             className="font-semibold underline hover:text-indigo-200"
//           >
//             Register
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }


// export default Login