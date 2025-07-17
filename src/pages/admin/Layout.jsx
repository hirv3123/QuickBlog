import React from 'react'
import { assets } from '../../assets/assets'
import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/admin/Sidebar'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {

const {axios, setToken, navigate } = useAppContext(); 

const logout = ()=> {
localStorage.removeItem('token');
axios.defaults.headers.common['Authorization'] = null;
setToken(null)
navigate('/')
}

  return (
    <>
<div className='flex items-center justify-between py-2 h-[70px] px-4 sm:px-12 border-b border-gray-200'>
<img src= {assets.logo} alt="" className='w-32 sm:w-40 cursor-pointer' onClick={()=> navigate('/')}/> 


<button onClick={logout} className='text-sm px-8 py-2 bg-primary text-white rounded-full cursor-pointer'>Logout</button>
</div>


  {/* <button onClick={()=>navigate('/admin')} className='flex items-center gap-2 rounded-full text-sm cursor-pointer bg-primary text-black px-10 py-2.5'> 
        Login
        
        <img src={assets.arrow} className='w-3' alt="carrow" /> */}

<div className='flex h-[calc(100vh-70px)]'>
{/* <div>sidebar</div> */}
<Sidebar/>
<Outlet/>

</div>
    </>
  )
}

export default Layout
