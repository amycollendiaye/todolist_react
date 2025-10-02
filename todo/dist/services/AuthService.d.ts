export declare class AuthService {
    private repo;
    login(login: string, password: string): Promise<false | {
        token: string;
        refesh: string;
        newuser: any;
    }>;
}
//# sourceMappingURL=AuthService.d.ts.map