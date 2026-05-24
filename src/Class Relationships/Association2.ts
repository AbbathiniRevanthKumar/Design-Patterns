class User {
  private name: string;
  private followers: User[] = [];
  private following: User[] = [];
  private messages: Message[] = [];

  constructor(name: string) {
    this.name = name;
  }

  getName(): string {
    return this.name;
  }
  getMessages(): Message[] {
    return this.messages;
  }

  getFollowers(): User[] {
    return this.followers;
  }

  getFollowing(): User[] {
    return this.following;
  }

  sendMessage(content: string, timestamp: string): void {
    const message = new Message(this, content, timestamp);
    this.messages.push(message);
  }

  follow(user: User) {
    if (user === this || this.following.includes(user)) {
      return;
    }
    this.following.push(user);
    user.followers.push(this);
  }
}

class Message {
  private author: User;
  private content: string;
  private timestamp: string;

  constructor(author: User, content: string, timestamp: string) {
    this.author = author;
    this.content = content;
    this.timestamp = timestamp;
  }

  getContent(): string {
    return this.content;
  }

  getTimestamp(): string {
    return this.timestamp;
  }

  getAuthor(): User {
    return this.author;
  }
}

export const runSocialNetwork = () => {
  const alice = new User("Alice");
  const bob = new User("Bob");
  const charlie = new User("Charlie");

  alice.follow(bob);
  alice.follow(alice);
  alice.follow(charlie);
  bob.follow(alice);

  alice.sendMessage("Hello world!", "10:00 AM");
  bob.sendMessage("Learning OOP!", "10:30 AM");

  console.log(`${alice.getName()} is following:`);
  for (const u of alice.getFollowing()) console.log(`  - ${u.getName()}`);

  console.log(`${bob.getName()}'s followers:`);
  for (const u of bob.getFollowers()) console.log(`  - ${u.getName()}`);

  console.log(`${alice.getName()}'s messages:`);
  for (const m of alice.getMessages())
    console.log(`  [${m.getTimestamp()}] ${m.getContent()}`);
};
