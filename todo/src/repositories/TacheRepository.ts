import {PrismaClient, type Tache} from '@prisma/client'
import  type { IRepository } from './IRepository.js'
export class TacheRepository implements IRepository <Tache>
{
      private Prisma:PrismaClient=new PrismaClient()
   async  findAll():Promise<Tache []>
   {
        return  await this.Prisma.tache.findMany()
   }
    async create (data: Omit<Tache, "id">):Promise<Tache>
    {
        return  await this.Prisma.tache.create({data})
    }
     async findById(id:number):Promise<Tache | null>
    {
        return await  this.Prisma.tache.findUnique({where:{id}})
    }  
     async update (id:number,data:Partial<Tache>):Promise<Tache>
     {
         return  await this.Prisma.tache.update({where:{id},data})
     }
    async  delete(id:number):Promise<void>
    {
          await this.Prisma.tache.delete({where:{id}})
    }

}