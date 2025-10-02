import type { Request, Response } from "express";
export declare class TacheController {
    private static service;
    static getAll(_: Request, res: Response): Promise<void>;
    static create(req: Request, res: Response): Promise<void>;
    static update(req: Request, res: Response): Promise<void>;
    static delete(req: Request, res: Response): Promise<void>;
    static getById(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=TacheController.d.ts.map