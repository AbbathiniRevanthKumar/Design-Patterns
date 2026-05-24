class Email {
  private readonly to: string;
  private readonly subject: string;
  private readonly cc: string[];
  private readonly bcc: string[];
  private readonly body: string | null;
  private readonly priority: string;
  private readonly attachments: string[];

  private constructor(emailBuilder: InstanceType<typeof Email.EmailBuilder>) {
    this.to = emailBuilder.getTo();
    this.subject = emailBuilder.getTo();
    this.cc = emailBuilder.getCC();
    this.bcc = emailBuilder.getBcc();
    this.body = emailBuilder.getBody();
    this.priority = emailBuilder.getPriority();
    this.attachments = emailBuilder.getAttachments();
  }

  toString(): string {
    return `Email sent to ${this.to} with subject ${this.subject},cc : ${this.cc},bcc : ${this.bcc}. Content : ${this.body} with Priority : ${this.priority} and attachments : ${this.attachments}`;
  }

  static EmailBuilder = class {
    private to: string;
    private subject: string;
    private ccList: string[] = [];
    private bccList: string[] = [];
    private bodyContent: string | null = null;
    private priority: string = "normal";
    private attachments: string[] = [];

    constructor(to: string, subject: string) {
      this.to = to;
      this.subject = subject;
    }

    getTo(): string {
      return this.to;
    }

    getSubject(): string {
      return this.subject;
    }

    getCC(): string[] {
      return this.ccList;
    }

    getBcc(): string[] {
      return this.bccList;
    }

    getBody(): string | null {
      return this.bodyContent;
    }

    getPriority(): string {
      return this.priority;
    }

    getAttachments(): string[] {
      return this.attachments;
    }

    //setMethods
    cc(cc: string): this {
      this.ccList.push(cc);
      return this;
    }
    bcc(bcc: string): this {
      this.bccList.push(bcc);
      return this;
    }

    body(body: string): this {
      this.bodyContent = body;
      return this;
    }

    setPriority(priority: string): this {
      this.priority = priority;
      return this;
    }

    addAttachments(attachment: string): this {
      this.attachments.push(attachment);
      return this;
    }
    build(): Email {
      return new Email(this);
    }
  };
}

export const emailSetup = () => {
  const email1 = new Email.EmailBuilder("revanth", "hello at 2am!")
    .body("Hello")
    .addAttachments("Welocme.png")
    .bcc("rev")
    .bcc("lask")
    .build();
 console.log(email1.toString());
};
