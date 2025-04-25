import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);
    this.account = new Account(this.client);
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );

      if (userAccount) {
        return userAccount;
      } else {
        return;
      }
    } catch (error) {
      throw error;
    }
  }

  async login({email, password}){
    try {
        return await this.account.createEmailPasswordSession(email, password)
    } catch (error) {
        throw error
    }
  }

  async getCurrentUser(){
    try {
      return await this.account.get();
    } catch (err) {
        throw err  
    }
  }

  async logout(){
    try {
        await this.account.deleteSession()
    } catch (error) {
        throw error
    }
  }
}

const authService = new AuthService();

export default authService;
