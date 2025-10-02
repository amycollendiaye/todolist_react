import { TacheRepository } from "../repositories/TacheRepository.js";
import {PrismaClient ,type Tache} from '@prisma/client'
 export class TacheService
{
    private repo:TacheRepository= new TacheRepository()
    async getAll():Promise<Tache[]>
    {
        return await this.repo.findAll()
    }
    async create(data:Omit<Tache,'id'>):Promise<Tache>
    {
        return await this.repo.create(data)
    }
    async Update(id:number, data:Partial<Tache>):Promise<Tache>
    {
        return await this.repo.update(id,data)

    }
    async delete(id:number):Promise<void>
    {
        await this.repo.delete(id)
    }
     async  getById(id:number):Promise<Tache | null>
     {
        return await this.repo.findById(id)
     }
}