import { Controller, Get } from '@nestjs/common';
import { PaymentServiceService } from './payment-service.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class PaymentServiceController {
  constructor(private readonly paymentServiceService: PaymentServiceService) {}

  @Get()
  getHello(): string {
    return this.paymentServiceService.getHello();
  }

  @MessagePattern('process-payment')
  processPayment(data: { orderId: string; amount: number }) {
    console.log('Processing payment for order:', data.orderId);
    // Simulate payment logic
    return { status: 'Payment successful', transactionId: 'tx-' + data.orderId };
  }
}
