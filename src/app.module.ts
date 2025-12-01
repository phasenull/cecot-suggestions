import { Module } from '@nestjs/common';
import { SuggestionModule } from './services/suggestions/suggestion.module';

@Module({
  imports: [SuggestionModule],
})
export class AppModule {}
