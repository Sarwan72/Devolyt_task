import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo-light.png'
import img1 from '../assets/img1.webp'
import img2 from '../assets/img2.png'
import img45 from '../assets/img45.avif'

const SignUp = () => {
  return (
    <div className='min-h-screen bg-black text-white p-6 '>
        <div className='flex flex-col lg:flex-row gap-6 min-h-screen'>
            {/* //lefft */}
            <div className='w-full lg:w-1/2 flex items-center justify-center' >
                <div className='w-full max-w-md bg-gray-800 border border-gray-700 rounded-xl p-8' >

            
                    <h1 className='text-3xl font-bold text-center'>Create your account</h1>
                    <button className='w-full border mt-5  border-gray-700 rounded-lg py-3 hover:bg-gray-600'> 🌐 Sign up with Google</button>
                    <div className='flex items-center gap-3 my-6'>
                        <div className='h-px bg-gray-700 flex-1'></div>
                        <span>OR</span>
                        <div className='h-px bg-gray-700 flex-1'></div>
                    </div>

                    <div className='w-full flex-col  mb-4'>
                        <label className='mb-2 text-sm block'>Name</label>
                        <input type="text"  placeholder='Enter Your name' className=' border border-gray-600 rounded-lg w-full rounded p-3 outline-none focus:border-blue-500 '/>
                    </div>
                    <div className='w-full flex-col  mb-4'>
                        <label className='mb-2 text-sm block'>Email</label>
                        <input type="text"  placeholder='Enter Your Email' className=' border border-gray-600 rounded-lg w-full rounded p-3 outline-none focus:border-blue-500 '/>
                    </div>
                    <div className='w-full flex-col  mb-4'>
                        <label className='mb-2 text-sm block'>Password</label>
                        <input type="text"  placeholder='Enter Your Password' className=' border border-gray-600 rounded-lg w-full rounded p-3 outline-none focus:border-blue-500 '/>
                    </div>
                    <div className='w-full flex-col  mb-4'>
                        <label className='mb-2 text-sm block'>Confirm Password</label>
                        <input type="text"  placeholder='Enter Your Confirm Password' className=' border border-gray-600 rounded-lg w-full rounded p-3 outline-none focus:border-blue-500 '/>
                    </div>
                    <div className='flex gap-2 text-sm text-gray-300 mb-5'>
                        <input type="checkbox" />
                        <p>
                            I agree to the{" "}
                            <span>Terms & Conditions</span>
                        </p>
                    </div>
                    <button className='w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold'>Create Account</button>
                    <p className='text-center text-gray-400 mt-6'> Already have an account?{" "}
                        <Link 
                        to="/login" className='text-blue-500 hover:text-blue-400'>
                         Sign in
                        </Link>
                    </p>
                </div>
            </div>
            {/* //right */}
            <div className='w-full lg:w-1/2 bg-gray-900 border boder-gray-800 rounded-xl p-4'>
                <div className='h-full flex flex-col justify-center'>
                     <div className='p-6'>
                        <div className='text-3xl font-bold text-pink-500 mb-5'>M</div>
                              <h2 className='text-3xl font bold mb-3'>Secure Dashboard Access</h2>
                              <p className='text-gray-400 mb-6'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, voluptatem culpa. Itaque, iste! Incidunt suscipit officiis recusandae dolorem consectetur sit! A powerful and secure platform for managing everything in one place</p>
                    
                     </div>
                    <div className='grid  sm:grid-cols-1 lg:grid-cols-2 gap-4'>
                        <div className='bg-gray-800 rounded-xl overflow-hidden border border-gray-700'>
                            <img src={img1} alt="" className='w-full h-62 object-cover'/>
                        </div>
                        <div className='bg-gray-800 rounded-xl justify-center border border-gray-700'>
                            <img src={img2} alt="" className='w-full h-52 object-cover'/>
                        </div>
                     
                        <div className='bg-gray-800 rounded-xl overflow-hidden border border-gray-700'>
                            <img src={img45} alt="" className='w-full h-52 object-cover'/>
                        </div>
                           <div className='bg-gray-800 rounded-xl overflow-hidden border border-gray-700'>
                            <img src={img1} alt="" className='w-full h-62 object-cover'/>
                        </div>
                       
                    </div>
                   
                </div>
            </div>
        </div>
    </div>
  )
}

export default SignUp