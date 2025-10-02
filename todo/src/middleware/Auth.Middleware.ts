import type{ NextFunction, Request,Response} from 'express'
import jwt from 'jsonwebtoken'
import type  JwtPlayload from 'jsonwebtoken'

declare global {
    namespace Express{
    interface Request{
    user?:jwt.JwtPayload | string
    }
}  
}
export   function middlewareAuth (req:Request,res:Response,next:NextFunction)
{
    const headers=req.headers["authorization"] as string 

    
    if(!headers) 
    {
        return  res.status(403).json("token manquant")
    }
    const token=headers.split(" ")[1] as string 
    if(!token) 
    {
        return res.status(403).json('token invalide ou manquant ')
    }


    try 
    {
        const accessToken=process.env.ACCESS_TOKEN as jwt.Secret
        if (token) 
        {
            const decode =  jwt.verify(token,accessToken)  
            req.user=decode
            return next()
        }
    
        
    } catch (error) {
        res.status(403).json('donnes invalides')
        
    }


}
