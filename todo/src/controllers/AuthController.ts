import { AuthService } from "../services/AuthService.js";
 import type {Request,Response} from "express"
 export class AuthController  {
    private static service :AuthService= new AuthService()
    static async seConnecter( req:Request,res:Response)
    {
        const  {login,pwd}=req.body

         const token= await AuthController.service.login(login,pwd)
         console.log(token);
         
         res.status(200).json(token)

    }


}