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
  const firstName = props.firstName
  const lastName = props.lastName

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




      <div className="flex h-[50px] items-center w-full  bg-[#00017B] px-[30px] text-[#fff] " >
        <div className='flex w-[calc(100%-50px)] space-x-[20px] rtl:space-x-reverse justify-start items-center h-[50px]'>
          <img src='/images/logowhite.svg' className='w-[50px]'/>
          <Link to="/admin-dashboard" className="font-bold">پنل ادمین داشبورد Metrixz</Link>
        </div>



        <div className="flex  w-[50px] h-full items-center">
          {/* Left side elements */}
          <button onClick={logoutHandler}> <h3 style={{ color: '#fff' }}>خروج</h3></button>
        </div>

        {/* <div className=" flex items-center justify-center flex-grow relative space-x-10" style={{ fontSize: 12, color: '#fff' }}>
            <Link className="text-white" to="/"> </Link>
            <Link className="text-white" to="/"> </Link>
            <Link className="text-white" to="/">  </Link>
            <Link className="text-white" to="/data-series">Brands </Link>
            <Link className="text-white" to="/data-series">Questions </Link>
            <Link className="text-white" to="/data-series">Data Series </Link>
            <Link className="text-white" to="/admin-dashboard">Dashboard</Link>
          </div> */}


      </div>

    </>
  )
}
