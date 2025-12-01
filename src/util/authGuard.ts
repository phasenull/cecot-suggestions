import { CanActivate, ExecutionContext } from "@nestjs/common";
import { Observable } from "rxjs";

export class AuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest();
        const headers = request.headers;
        const apiKey = headers['x-api-key'];
        // Simple API key check (replace 'your-secret-api-key' with your actual key)
        if (process.env.API_KEY && apiKey === process.env.API_KEY) {
            return true;
        }
        return false;
    }
}