import { NestFactory } from '@nestjs/core';
import { OrderServiceModule } from './order-service.module';
import { Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
   let app = await NestFactory.createMicroservice(OrderServiceModule)
   const config = app.get(ConfigService)
   
  app = await NestFactory.createMicroservice(OrderServiceModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.HOST ?? config.get('HOST'),
      port: process.env.ORDER_SERVICE_PORT ?? config.get('ORDER_SERVICE_PORT'),
    },
  })
  await app.listen();
}
bootstrap();
