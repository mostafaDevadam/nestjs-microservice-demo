import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
 const app = await NestFactory.create(AppModule);
 app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 7000);
  console.log('API Gateway is listening on 7000', );
}
bootstrap();
