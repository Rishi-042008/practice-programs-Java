package com.company.Errors_and_Exceptions;

import java.util.Scanner;

public class Age_validator {
    static class InvalidAgeException extends Exception{
        public String toString(){
            return "Minor you are not allowed";
        }
    }
    public static void main(String[] args) throws InvalidAgeException {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the age : ");
        int age = sc.nextInt();
        try {
            if(age<18){
                throw new InvalidAgeException();
            }else {
                System.out.println("Valid age");
            }
        }catch (InvalidAgeException e){
            System.out.println(e.toString());
        }

    }
}