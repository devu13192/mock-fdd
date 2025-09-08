import React, {useEffect} from 'react';
import {  useNavigate } from 'react-router-dom'
import {GoogleButton} from "react-google-button"
import { UserAuth} from '../../context/AuthContext';
import "./Login.css"
const Login = () => {
    const navigate = useNavigate()
    const {googleSignin,user}  = UserAuth()
    const handleGoogleSignin = async ()=>{
        try {
            await googleSignin();
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(()=>{
        document.title = 'Login'
      },[])
    useEffect(()=>{
        if(user != null){
            const email = user?.email?.toLowerCase?.()
            const allowedAdmins = ['kudevupriya@gmail.com', 'devupriyaku2026@mca.ajce.in']
            if(allowedAdmins.includes(email)){
                const adminUrl = process.env.REACT_APP_ADMIN_URL
                if(adminUrl){
                    window.location.replace(adminUrl)
                } else {
                    navigate('/admin')
                }
            } else {
                navigate('/profile')
            }
        }
    },[user,navigate])
    return(
        <>
        <div className='login-container'>
                <h1>Ready to get started?</h1>
                <h3>( Login using your college mail id ) </h3>
                <GoogleButton onClick={handleGoogleSignin}/>
                <h3>PS : Our services are only available for students of AJCE right now due to scalability issues.</h3>
        </div>
        </>
    )
}
 
export default Login
