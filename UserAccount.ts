
export interface User {
  id: number;
  username: string;
  email: string;
}

export class UserAccount implements User {
  id: number;
  username: string;
  email: string;

  constructor(id: number, username: string, email: string) {
    this.id = id;
    this.username = username;
    this.email = email;
  }

  getProfile(): void {
    console.log(`Username: ${this.username}, Email: ${this.email}`);
  }
}

// Contoh penggunaan
const user1 = new UserAccount(1, "azis_ganteng", "azis@example.com");
user1.getProfile();
