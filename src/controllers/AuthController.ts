// CONTROLLER: Authentication logic
import { UserModel } from '../models/User';

export class AuthController {
  private userModel: UserModel;

  constructor(userModel: UserModel) {
    this.userModel = userModel;
  }

  handleLogin(username: string, password: string): { success: boolean; message: string } {
    const success = this.userModel.login(username, password);
    if (success) {
      return { success: true, message: 'Login successful!' };
    }
    return { success: false, message: 'Invalid credentials!' };
  }

  handleRegister(username: string, password: string): { success: boolean; message: string; autoLogin?: boolean } {
    if (!username || !password) {
      return { success: false, message: 'Username and password are required!' };
    }

    const success = this.userModel.register(username, password);
    if (success) {
      // Auto-login after successful registration
      this.userModel.login(username, password);
      return { success: true, message: 'Registration successful! Welcome!', autoLogin: true };
    }
    return { success: false, message: 'Username already exists!' };
  }

  handleLogout(): void {
    this.userModel.logout();
  }

  isAuthenticated(): boolean {
    return this.userModel.isAuthenticated();
  }
}