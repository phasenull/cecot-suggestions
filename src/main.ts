import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { apiReference } from "@scalar/nestjs-api-reference";
import { ValidationPipe } from "./util/validation.pipe";
const config = new DocumentBuilder()
	.setTitle("CECOT API DOCS")
	.setDescription("API documentation for project CECOT")
	.setVersion("1.0")
	.build();
async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const document = SwaggerModule.createDocument(app, config);
	app.use(
		"/docs",
		apiReference({ content: document, pageTitle: "CECOT API Docs" })
	);
	app.useGlobalPipes(new ValidationPipe())
	await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
