import { PrismaClient  ,type User } from "@prisma/client";

export class AuthRepository 
{
    private prisma:PrismaClient=new PrismaClient()
   async  getUser(login:string, pwd:string)
   {
        return  await this.prisma.user.findUnique(
            {where:{login}}
        )
   }
}