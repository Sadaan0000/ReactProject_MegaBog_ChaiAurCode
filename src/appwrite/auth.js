/* eslint-disable no-unused-vars */
import conf from '../config/config';
import { Client, Account, ID } from "appwrite";


export class AuthService {

    client = new Client();
    account;

    constructor(){

        // this.client.setEndpoint(conf.appwriteUrl);
        this.client.setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);

    }

    async createAccount({email, password, name}) {
        try{
           const userAccount = await this.account.create(ID.unique(), email,password,name);

           if( userAccount){
                //call other method
                

           } else {
                return userAccount;
           }
        }catch(error){
            console.error("Account creation failed:", error);
            throw error;
        }
    }
    
    async login({email,password}){
        try{
            return await this.account.createEmailPasswordSession(email, password);
        }catch(error){
            console.error("Account login failed:", error);
            throw error;
        }
    }

    async getCurrentUser() {
        try{
            return await this.account.get();
        } catch (error) {
            console.log("not logged in", error);
        }
        return null;
    }

    async logout() {
        try{
            await this.account.deleteSessions();
        } catch (error) {
            console.log("not logged in", error);
        }
    }

}

const authService = new AuthService();

export default authService