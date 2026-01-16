import { Controller, Get } from '@nestjs/common';
import { OrderServiceService } from './order-service.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class OrderServiceController {
  constructor(private readonly orderServiceService: OrderServiceService) {}

  @Get()
  getHello(): string {
    return this.orderServiceService.getHello();
  }

  @MessagePattern('create-order')
  createOrder(data: {id: string, amount: number}) {
    console.log("Order created:", data);
    return { status: 'Order processed', orderId: data.id };
  }
}
