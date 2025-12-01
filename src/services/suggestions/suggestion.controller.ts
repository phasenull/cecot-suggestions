import { Body, Controller, Get, Post } from "@nestjs/common";
import { desc } from "drizzle-orm";
import { UseAuth } from "src/util/authGuard";
import { db } from "src/util/db";
import { suggestions } from "src/util/schema";
import { SuggestionsDTO } from "./suggestion.models";

@Controller({ path: "suggestions" })
@UseAuth()
export class SuggestionController {
	@Get("/list")
	async listSuggestions() {
		const entries = await db
			.select()
			.from(suggestions)
			.orderBy(desc(suggestions.created_at))
			.limit(500);
		return { data: entries, count: entries.length };
	}

	@Post("/add")
	async addSuggestion(@Body() body: SuggestionsDTO.CreateSuggestions) {
		const result = await db
			.insert(suggestions)
			.values({
				user_id: body.user_id,
				content: body.content,
			})
			.returning();
		return { data: result };
	}
}
