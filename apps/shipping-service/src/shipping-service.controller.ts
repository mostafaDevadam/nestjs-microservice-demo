import { Controller, Get } from '@nestjs/common';
import { ShippingServiceService } from './shipping-service.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class ShippingServiceController {
  constructor(private readonly shippingServiceService: ShippingServiceService) {}

  @Get()
  getHello(): string {
    return this.shippingServiceService.getHello();
  }

  @MessagePattern('ship-order')
  shipOrder(data: { orderId: string; address: string }) {
    console.log('Shipping order:', data.orderId, 'to', data.address);
    // Simulate shipping logic
    return { status: 'Order shipped', trackingId: 'track-' + data.orderId };
  }
}
