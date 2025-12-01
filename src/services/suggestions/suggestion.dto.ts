import { ApiProperty } from "@nestjs/swagger";
import { IsInt, isInt, IsString } from "class-validator";

export namespace SuggestionsDTO {
    
    export class CreateSuggestions {
        @IsInt()
        @ApiProperty({description: "Player's user ID"})
        user_id: number;
        @IsString({message: "Content must be a string"})
        @ApiProperty({description: "Suggestion content"})
        content: string;
    }

    export class ReplyToSuggestion {
        @IsString({message: "Reply must be a string"})
        @ApiProperty({description: "Reply content"})
        reply: string;

        @IsInt()
        @ApiProperty({description: "Replier's user ID"})
        replied_by: number;
    }
}