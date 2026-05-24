interface PaymentGateway {
  initiatePayment(amount: number): void;
}

class StripePayment implements PaymentGateway {
  initiatePayment(amount: number): void {
    console.log(
      `Payment processing using Stripe Payment,amount : Rs.${amount}`,
    );
  }
}

class PayPalPayment implements PaymentGateway {
  initiatePayment(amount: number): void {
    console.log(
      `Payment processing using PayPal Payment,amount : Rs.${amount}`,
    );
  }
}

class CheckoutService {
  private paymentMethod: PaymentGateway;

  constructor(paymentMethod: PaymentGateway) {
    this.paymentMethod = paymentMethod;
  }

  setPaymentMethod(paymentMethod: PaymentGateway): void {
    this.paymentMethod = paymentMethod;
  }

  checkout(amount: number): void {
    this.paymentMethod.initiatePayment(amount);
  }
}

export const checkoutItems = (): void => {
  const stripePayment: PaymentGateway = new StripePayment();

  const checkoutService: CheckoutService = new CheckoutService(stripePayment);
  checkoutService.checkout(2000);

  const paypalPayment: PaymentGateway = new PayPalPayment();
  checkoutService.setPaymentMethod(paypalPayment);
  checkoutService.checkout(4000);
};

//LogFormatter
interface Formatter {
  format(message: string): string;
}

class PlainFormatter implements Formatter {
  format(message: string): string {
    return `${message}`;
  }
}

class JSONFormatter implements Formatter {
  format(message: string): string {
    return `{"log" : ${message}}`;
  }
}

class Logger {
  private formatter: Formatter;

  constructor(formatter: Formatter) {
    this.formatter = formatter;
  }

  log(message: string): void {
    const formattedMsg = this.formatter.format(message);
    console.log(formattedMsg);
  }
}

export const loggigService = (): void => {
    const PlainLogger = new Logger(new PlainFormatter());
    const JSONLogger = new Logger(new JSONFormatter());

    PlainLogger.log("Hello");
    JSONLogger.log("Hello");
};
