import type { User } from "@prisma/client";
import { AuthRepository } from "../repositories/AuthRepository.js"; 
import bcrypt from 'bcrypt'
 import  jwt from 'jsonwebtoken'
const  accessToken=process.env.ACCESS_TOKEN as string
const refeshToken=process.env.REFRESH_TOKEN  as string
export class AuthService

{
  private repo:AuthRepository= new AuthRepository()
     async login(login:string,password:string)
   {
        const user= await this.repo.getUser(login,password)
         if(!user) return false
        const pwddecrypt = await bcrypt.compare(password ,user.pwd)
                const { pwd, ...newuser } = user

         if (!pwddecrypt) return false
         const token= jwt.sign(
          {
            id:user.id,
            login:user.login
          },
          accessToken,
          { expiresIn: "1h" }                      // durée de validité

         )
         const refesh=jwt.sign(
          {
               id:user.id,
            login:user.login,

          },
          refeshToken,
          { expiresIn: "1h" }                      // durée de validité

         )
          return { 
            token,
            refesh,
            newuser
            
          }
            }
}