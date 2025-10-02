import { UserService } from "../services/UserService.js";
import type  { Request,Response } from "express";
import {validateuser} from '../validator/validateuser.js'
 export class UserController
{

    private static service=new UserService()

  static   async getAll (req:Request,res:Response)
    {
        const users= await UserController.service.getALl()
        res.status(200).json(users)
    }
     static  async getById(req:Request,res:Response)
     {
        const id:number= Number(req.params.id)
        const user=await UserController.service.getById(id)
        res.status(200).json(user)

     }
     static async create(req:Request,res:Response)
      {
         try {
            const data=req.body
            const datavalide =validateuser.safeParse(data)
            if(datavalide.success)
            {
   
                const user= await UserController.service.create(datavalide.data)
                      return  res.status(201).json(user)
   
            }
            else
                {
                     return res.json(datavalide.error.issues)
                }
            
         } catch (error) {
            res.send(' echec de creation  de utilisateur')
            
         }
        

      }

}