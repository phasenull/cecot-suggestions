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
}