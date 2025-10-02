 import type { IRepository } from "./IRepository.js";
  import {PrismaClient ,type User} from '@prisma/client'
export   class UserRepository implements IRepository<User>{
      private prisma:PrismaClient =new PrismaClient()
      async create (data:Omit<User ,'id'>):Promise<User>
       {
                return this.prisma.user.create({data})
       }
        async findById(id:number):Promise <User | null>
        {
             return this.prisma.user.findUnique({where:{id}})
        }
        async delete(id: number): Promise<void> {
             this.prisma.user.delete({where:{id}})
         }
          async update(id:number, data:Partial<User>):Promise<User>
          {

            return this.prisma.user.update({where:{id},data})
          }
        async    findAll():Promise<User[]>
        { 
            
            return this.prisma.user.findMany()

        }
}