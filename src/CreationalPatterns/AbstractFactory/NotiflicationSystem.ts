interface Message {
  setContent(to: string, body: string): void;
  format(): string;
}

interface Sender {
  send(message: Message): void;
}

class EmailMessage implements Message {
  private to: string = "";
  private body: string = "";

  setContent(to: string, body: string): void {
    this.body = body;
    this.to = to;
  }

  format(): string {
    return `Email  to <${this.to}> : <${this.body}>`;
  }
}

class SMSMessage implements Message {
  private to: string = "";
  private body: string = "";

  setContent(to: string, body: string): void {
    this.body = body.length > 160 ? body.substring(0, 160) : body;
    this.to = to;
  }

  format(): string {
    return `SMS  to ${this.to}:${this.body}`;
  }
}

class EmailSender implements Sender {
  send(message: Message): void {
    console.log(`Sending via SMTP : ${message.format()}`);
  }
}

class SMSSender implements Sender {
  send(message: Message): void {
    console.log(`Sending via SMS : ${message.format()}`);
  }
}

interface NoftiflicationFactory {
  createMessage(): Message;
  createSender(): Sender;
}

class EmailFactory implements NoftiflicationFactory {
  createMessage(): Message {
    return new EmailMessage();
  }
  createSender(): Sender {
    return new EmailSender();
  }
}

class SMSFactory implements NoftiflicationFactory {
  createMessage(): Message {
    return new SMSMessage();
  }
  createSender(): Sender {
    return new SMSSender();
  }
}

class NotiflicationService {
  private factory: NoftiflicationFactory;

  constructor(factory: NoftiflicationFactory) {
    this.factory = factory;
  }

  notify(to: string, body: string) {
    const message = this.factory.createMessage();
    message.setContent(to, body);
    const sender = this.factory.createSender();
    sender.send(message);
  }
}

export function NotificationMain() {
  console.log("=== Email Notification ===");
  const emailService = new NotiflicationService(new EmailFactory());
  emailService.notify("alice@example.com", "Your order has been shipped!");

  console.log();

  console.log("=== SMS Notification ===");
  const smsService = new NotiflicationService(new SMSFactory());
  smsService.notify("+1-555-0123", "Your order has been shipped!");
}
