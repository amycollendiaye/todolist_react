import { TacheService } from "../services/TacheService.js";
 import type {Request,Response} from "express"
//   npm install --save-dev typescript @types/express @types/node ts-node

 export class TacheController 
 {
    private static service:TacheService=new TacheService()
    static async getAll(_:Request,res:Response)
    {
        const taches= await TacheController.service.getAll()
        res.status(200).json(taches)
    }
     static async create(req:Request,res:Response)
     {
        const tache= await TacheController.service.create(req.body)
        res.status(201).json(tache)
     }
    static async update(req:Request,res:Response)
    {
            const id =  Number (req.params.id)
                const data = req.body
                const tache = await   TacheController.service.Update(id, data) 
                res.status(200).json(tache)
    }
    static async  delete(req:Request,res:Response){
    const id = Number( req.params.id)
    const tache = await TacheController.service.delete(id)
    }
     static async getById(req:Request,res:Response)
     {
        const id= Number(req.params.id)
        const tache =await TacheController.service.getById(id)
        res.status(200).json(tache)
     }

 }