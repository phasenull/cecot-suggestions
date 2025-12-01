import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { and, asc, desc, eq, isNull, sql } from "drizzle-orm";
import { UseAuth } from "src/util/authGuard";
import { db } from "src/util/db";
import { suggestions } from "src/util/schema";
import { SuggestionsDTO } from "./suggestion.dto";

@Controller({ path: "suggestions" })
@UseAuth()
export class SuggestionController {
	@Get("/list-unread")
	async listUnreadSuggestions() {
		const entries = await db
			.select()
			.from(suggestions)
			.where(isNull(suggestions.replied_at))
			.orderBy(asc(suggestions.created_at))
			.limit(500);
		return { data: entries, count: entries.length };
	}

	@Get("/:user_id/list")
	async listSuggestions(@Param() params: { user_id: number }) {
		const entries = await db
			.select()
			.from(suggestions)
			.where(eq(suggestions.user_id, params.user_id))
			.orderBy(desc(suggestions.created_at))
			.limit(50);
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

	@Post("/:user_id/:suggestion_id/reply")
	async replyToSuggestion(
		@Param() params: { user_id: number; suggestion_id: number },
		@Body() body: SuggestionsDTO.ReplyToSuggestion
	) {
		const { suggestion_id: id } = params;
		const result = await db
			.update(suggestions)
			.set({
				reply: body.reply,
				replied_at: sql`(unixepoch())`,
				replied_by: body.replied_by,
			})
			.where(
				and(
					eq(suggestions.suggestion_id, Number(id)),
					eq(suggestions.user_id, params.user_id),
					isNull(suggestions.replied_at),
					isNull(suggestions.reply)
				)
			)
			.returning();
		return { data: result };
	}
}
