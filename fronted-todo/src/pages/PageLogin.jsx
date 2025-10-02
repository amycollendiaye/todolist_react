import react, { useState } from 'react'
import Input from '../components/input.jsx'
import { Link ,useNavigate} from 'react-router-dom'
import  logo from '../assets/logo.png'
 import { inputLogin,inputPwd ,buttonLogin} from '../datas/datainput.js'
import Button from '../components/Button.jsx'
import authService from '../api/auth.js'

export default function PageLogin()
 {  
        const navigate = useNavigate()

   const [email,setEmail]=useState("")
    const  handleEmailChange = (e) =>
    {
        setEmail(e.target.value);
    }
     const [password,setPassword]=useState("")
    const  handlePasswordChange = (e) =>
    {
        setPassword(e.target.value);
    }

 const handleSubmit = async (e)=>{
  console.log(`   l 'email saisi est${email}`);
  console.log(`   l 'passwors saisi est${password}`);
  e.preventDefault()
  try{
    const data= await authService.login(email,password)

    console.log(data.data.newuser);
    
    if(data.data.newuser)
    {
       navigate('/home')
    }

  }
  catch{
     
  }


   
  

 }
  return (
    <div class="min-h-screen  flex items-center justify-center p-4">
     

     
      <div class="relative z-10 w-full max-w-md">
        <div class="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
          
          {/* entete*/}
          <div class="text-center mb-8">
            <div class="w-16 h-16  rounded-full mx-auto mb-4 flex items-center justify-center">
              <img src={logo} alt="" class="w-ful h-full text-white"  />
            </div>
            <h1 class="text-2xl font-bold text-gray-800 mb-2">Bienvenue</h1>
            <p class="text-gray-600">Connectez-vous à votre compte</p>
          </div>

          {/*  div de email*/}
 
          <form class="space-y-6"   method="post" onSubmit={handleSubmit}>
            
         {/* div de email*/}
            <div>
              <label htmlFor="email" class="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                </div>
                <Input data={{...inputLogin, value:email, onChange:handleEmailChange }}/>

        
                 
              </div> 
            </div>

          
            <div>
              <label htmlFor="password" class="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                </div>
                <Input data={{...inputPwd,value:password, onChange: handlePasswordChange }}/>
                 
               
                
              </div>
            </div>
         
                      <Button data={{...buttonLogin }}  />

          

          
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Ou</span>
              </div>
            </div>

         
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Pas encore de compte ?{' '}
                    <span class="text-blue-600 hover:text-blue-500 font-medium">
                         <Link  to='/register' >Creer un compte</Link>
                    </span> 

                   
              </p>
            </div>
          </form>
        </div>
      </div>
 <div>
  {/* { console.log(getUsers()) } */}
 </div>
    </div>

  )
}