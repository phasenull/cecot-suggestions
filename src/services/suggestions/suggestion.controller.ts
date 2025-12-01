import { Controller, Get } from "@nestjs/common";
import { desc } from "drizzle-orm";
import { db } from "src/util/db";
import { suggestions } from "src/util/schema";

@Controller({ path: "suggestions" })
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
}
