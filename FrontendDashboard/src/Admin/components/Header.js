import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { userLogoutAction } from '../../actions/userActions'
import { Link } from 'react-router-dom'

import { useLocation, useNavigate } from "react-router-dom";

const navigation = [
  { name: 'Dashboard', to: '/', current: true },
  { name: 'Data Series', to: '/data-series', current: false },

]


function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Example(props) {
  const firstName=props.firstName
  const lastName=props.lastName

    const userLogin = useSelector(state => state.userLogin)
    const { userInfo } = userLogin
    const dispatch = useDispatch()
    let navigate = useNavigate();

    const logoutHandler = () => {
        dispatch(userLogoutAction())
        navigate('/');

    }
  return (
    <>

   

   
<header className="items-center w-full  bg-[#00017B] p-2" >


        <div className="flex justify-between items-center">
        
        
          <div className="flex items-center space-x-4">
            {/* Left side elements */}
            <div className="flex-shrink-0  h-12">
            <div className="h-full flex items-center justify-center  text-white">
          <button onClick={logoutHandler}> <h3 style={{color:'#fff'}}>Exit</h3></button>  
          </div>
        </div>
          </div>

          <div className=" flex items-center justify-center flex-grow relative space-x-10" style={{ fontSize: 12,color:'#fff' }}>
            <Link  className="text-white"  to="/"> </Link>
            <Link className="text-white" to="/"> </Link>
            <Link  className="text-white"  to="/">  </Link>
            <Link  className="text-white"  to="/data-series">Brands </Link>
            <Link  className="text-white"  to="/data-series">Questions </Link>
            <Link  className="text-white"  to="/data-series">Data Series </Link>
            <Link className="text-white" to="/admin-dashboard">Dashboard</Link>
          </div>
          
          <div className="flex-shrink-0 p-2 h-12 text-sm hidden md:block" style={{ fontSize: 12 }}>
          <div className="h-full flex items-center justify-center  text-white">{userInfo?.username}</div>

          </div>
        </div>
        
      </header>
    </>
  )
}
