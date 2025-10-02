import { z } from "zod";
export const validateuser = z.object({
    login: z.email("l'email est  invalide"),
    pwd: z.string().min(5, 'le mot de passe doit avoir max 5 ')
});
//# sourceMappingURL=validateuser.js.map