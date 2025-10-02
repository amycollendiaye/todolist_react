import { UserRepository } from "../repositories/UserRepository.js";
import { PrismaClient ,type User } from "@prisma/client";
import bcrypt from 'bcrypt';

 export class UserService
 {
    private  repo:UserRepository=new UserRepository()
    async create(data:Omit<User , "id">):Promise<User>
    {
        const pwdhasher= await bcrypt.hash(data.pwd,10)
        const user = {
    ...data,
    pwd: pwdhasher,
  };
        return this.repo.create(user)
    }
    async Update(id:number, data:Partial<User>):Promise<User>
        {
            return await this.repo.update(id,data)
    
        }
        async delete(id:number):Promise<void>
        {
            await this.repo.delete(id)
        }
        async  getById(id:number):Promise<User | null>
        {
            return await this.repo.findById(id)
        }async  getALl():Promise<User []>
        {
            return await this.repo.findAll()
        }

}