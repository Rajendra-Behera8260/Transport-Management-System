// import React, { useState } from 'react'
// import { Link } from 'react-router-dom';


// const Home = () => {

//   const [show, setshow] = useState(null)


//   const btnClicked = (id) => {
//     // setshow(!show);
//     if (show === id) {
//       setshow(null)
//     }
//     else {
//       setshow(id)
//     }
//   };

//   return (

//     <div>
//       <div className=' h-full w-full bg-white'>

//         <div className=''>
//           <img className="h-screen w-screen" src="/public/home-photo.jpg" alt="home photo" />
//           {/* <img src="/public/home2.jpg" alt="" /> */}
//         </div>
//       </div>
//       <div className='h-screen w-full bg-white flex justify-around mt-8'>
//         <div className='bg-white h-[35vh] w-[25%] mt-5 rounded-xl '>

//           <Link to={'/about'} className='flex justify-center text-opacity-20 font-semibold text-lg '>
//             About Us
//           </Link>

//           <p className='pt-5 pl-7 text-sm  from-neutral-100   w-[80%] justify-center'>
//             Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt quidem doloremque ipsum sit eum itaque? Magni unde, sit architecto dignissimos quod rem nemo optio tenetur porro provident nam nulla iste repellat iure. Dolorum, ipsa at, totam sed sit facilis, voluptatem veniam voluptas dignissimos sapiente ab? Unde inventore hic suscipit. Minima.

//             <button onClick={() => btnClicked(1)} className='bg-gray-400 rounded-xl font-normal w-20 h-7  hover:text-gray-100 m'>
//               Read more
//               {/* {show && (<p className='pt-5 pl-7 text-sm  from-neutral-100   w-[80%] justify-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus quia, cumque dolore velit tempore non cum ullam in minima? Maiores!

//             </p>
//             )} */}
//             </button>
//           </p>
//           {show === 1 && (<p className='pt-5 pl-7 text-sm  from-neutral-100   w-[80%] justify-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus quia, cumque dolore velit tempore non cum ullam in minima? Maiores!

//           </p>
//           )}

//         </div>
//         <div className='bg-white h-[35vh] w-[25%] mt-5 rounded-xl '>
//           <Link to={'/'} className='flex justify-center text-opacity-20 font-semibold text-lg '>
//             Our Service
//           </Link>
//           <p className='pt-5 pl-7 text-sm  from-neutral-100   w-[80%] justify-center'>
//             Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt quidem doloremque ipsum sit eum itaque? Magni unde, sit architecto dignissimos quod rem nemo optio tenetur porro provident nam nulla iste repellat iure. Dolorum, ipsa at, totam sed sit facilis, voluptatem veniam voluptas dignissimos sapiente ab? Unde inventore hic suscipit. Minima.

//             <button onClick={() => btnClicked(2)} className='bg-gray-400 rounded-xl font-normal w-20 h-7  hover:text-gray-100'>
//               Read more
//               {/* {show && (<p className='pt-5 pl-7 text-sm  from-neutral-100   w-[80%] justify-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus quia, cumque dolore velit tempore non cum ullam in minima? Maiores!

//             </p>
//             )} */}
//             </button>
//           </p>
//           {show === 2 && (<p className='pt-5 pl-7 text-sm  from-neutral-100   w-[80%] justify-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus quia, cumque dolore velit tempore non cum ullam in minima? Maiores!

//           </p>
//           )}

//         </div>
//         <div className='bg-white h-[35vh] w-[25%] mt-5 rounded-xl '>
//           <Link to={'/'} className='flex justify-center text-opacity-20 font-semibold text-lg '>
//             Career Prospects
//           </Link>
//           <p className='pt-5 pl-7 text-sm  from-neutral-100   w-[80%] justify-center'>
//             Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt quidem doloremque ipsum sit eum itaque? Magni unde, sit architecto dignissimos quod rem nemo optio tenetur porro provident nam nulla iste repellat iure. Dolorum, ipsa at, totam sed sit facilis, voluptatem veniam voluptas dignissimos sapiente ab? Unde inventore hic suscipit. Minima.

//             <button onClick={() => btnClicked(3)} className='bg-gray-400 rounded-xl font-normal w-20 h-7  hover:text-gray-100'>
//               Read more
//               {/* {show && (<p className='pt-5 pl-7 text-sm  from-neutral-100   w-[80%] justify-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus quia, cumque dolore velit tempore non cum ullam in minima? Maiores!

//             </p>
//             )} */}
//             </button>
//           </p>
//           {show === 3 && (<p className='pt-5 pl-7 text-sm  from-neutral-100   w-[80%] justify-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus quia, cumque dolore velit tempore non cum ullam in minima? Maiores!

//           </p>
//           )}
//         </div>
//       </div>
//       <div></div>
//     </div>
//   )
// }

// export default Home