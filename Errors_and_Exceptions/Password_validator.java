package com.company.Errors_and_Exceptions;


import java.util.Scanner;

class WeakPasswordException extends Exception{
    public String toString(){
        return "Weak password";
    }

    public String getMessage() {
        return "Enter the password more than 8 characters";
    }
}
public class Password_validator {
    public static void main(String[] args) throws WeakPasswordException{
        Scanner sc = new Scanner(System.in);
        String password = sc.next();
        try{
            if(password.length()<8){
                throw new WeakPasswordException();
            }else {
                System.out.println("Strong Password");
            }
        }catch (WeakPasswordException e){
            System.out.println(e.toString());
            System.out.println(e.getMessage());
        }
    }
}