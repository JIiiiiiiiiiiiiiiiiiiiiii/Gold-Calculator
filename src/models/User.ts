// MODEL: User authentication and management
export interface User {
    username: string;
    password: string;
  }
  
  export class UserModel {
    private users: User[] = [];
    private currentUser: User | null = null;
  
    register(username: string, password: string): boolean {
      if (this.users.find(u => u.username === username)) {
        return false;
      }
      this.users.push({ username, password });
      return true;
    }
  
    login(username: string, password: string): boolean {
      const user = this.users.find(
        u => u.username === username && u.password === password
      );
      if (user) {
        this.currentUser = user;
        return true;
      }
      return false;
    }
  
    logout(): void {
      this.currentUser = null;
    }
  
    isAuthenticated(): boolean {
      return this.currentUser !== null;
    }
  
    getCurrentUser(): User | null {
      return this.currentUser;
    }
  }