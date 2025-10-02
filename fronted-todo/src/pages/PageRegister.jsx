import React from "react"
 import {   buttonRegister, inputPwd, inputPwdTrue, lastname, nameUser } from "../datas/datainput.js"
import Input from "../components/input.jsx"
import Button from "../components/Button.jsx"
import { Link } from "react-router-dom"
 import logo from '../assets/logo.png'
export default function PageRegsiter()
{
    return (
     
                  <div class="min-h-screen  flex items-center justify-center p-4">
     

     
      <div class="relative z-10 w-full max-w-md">
        <div class="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
          
          {/* entete*/}
          <div class="text-center mb-8">
           <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center">
                         <img src={logo} alt="" class="w-ful h-full text-white"  />
                       </div>
            <h1 class="text-2xl font-bold text-gray-800 mb-2">TODO Votre  plateforme de gestion des taches</h1>
            <p class="text-gray-600">Vouler-vous  creer un nouveau compte</p>
          </div>

 
          <div class="space-y-6">
            
         {/* div de nom de utiliteur*/}
            <div>
              <label htmlFor="email" class="block text-sm font-medium text-gray-700 mb-2">
                Nom complet :
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                </div>
                <Input data={lastname}/>
        
                 
              </div>
            </div>

          {/*  div du nom utilsateur */}
            <div>
              <label htmlFor="password" class="block text-sm font-medium text-gray-700 mb-2">
                Nom d'utilsateur :
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                </div>
                <Input data={nameUser}
                 
                />
                
              </div>
            </div>

             <div>
              <label htmlFor="password" class="block text-sm font-medium text-gray-700 mb-2">
            Mot de passe :
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                </div>
                <Input data={inputPwd}
                 
                />
                
              </div>
            </div>
             <div>
              <label htmlFor="password" class="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe confirmé :
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                </div>
                <Input data={inputPwdTrue}
                 
                />
                
              </div>
            </div>

          
            <Button data={buttonRegister}/>

          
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
                  comptez vous a votre compte ?{' '}
                    <span class="text-blue-600 hover:text-blue-500 font-medium">
                         <Link  to='/' >Compter a votre compte</Link>
                    </span> 

                   
              </p>
            </div>

         
        
          </div>
        </div>
      </div>

    </div>
     
     
  )    
}