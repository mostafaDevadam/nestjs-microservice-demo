import { NestFactory } from '@nestjs/core';
import { PaymentServiceModule } from './payment-service.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
   const app = await NestFactory.createMicroservice(PaymentServiceModule, {
      transport: Transport.TCP,
      options: {
        host: 'localhost',
        port: 7002,
      },
    });
  await app.listen();
}
bootstrap();
