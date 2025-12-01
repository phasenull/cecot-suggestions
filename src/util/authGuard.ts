import {
	applyDecorators,
	CanActivate,
	ExecutionContext,
	UseGuards,
} from "@nestjs/common";
import { ApiHeader } from "@nestjs/swagger";
import { Observable } from "rxjs";

class AuthGuard implements CanActivate {
	canActivate(
		context: ExecutionContext
	): boolean | Promise<boolean> | Observable<boolean> {
		const request = context.switchToHttp().getRequest();
		const headers = request.headers;
		const apiKey = headers["x-cecot-api-key"];
		// Simple API key check (replace 'your-secret-api-key' with your actual key)
		if (process.env.API_KEY && apiKey === process.env.API_KEY) {
			return true;
		}
		return false;
	}
}
// build decorator for guard
export const UseAuth = () => {
	return applyDecorators(
		UseGuards(AuthGuard),
		ApiHeader({
			name: "x-cecot-api-key",
			description: "API Key for authentication",
			required: true,
			allowEmptyValue: false,
			example: "your-secret-api-key",
			schema: {
				type: "string",
			},
		})
	);
};
