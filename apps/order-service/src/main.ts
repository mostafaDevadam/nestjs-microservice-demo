import { NestFactory } from '@nestjs/core';
import { OrderServiceModule } from './order-service.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  //const app = await NestFactory.create(OrderServiceModule);
  const app = await NestFactory.createMicroservice(OrderServiceModule, {
    transport: Transport.TCP,
    options: {
      host: 'localhost',
      port: 7001,
    },
  });
  await app.listen();
}
bootstrap();
