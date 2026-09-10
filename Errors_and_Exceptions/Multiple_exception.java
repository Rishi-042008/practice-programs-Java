package com.company.Errors_and_Exceptions;

import java.util.Scanner;

public class Multiple_exception {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the value of a :");
        String a = sc.next();
        System.out.println("Enter the value of b :");
        String b = sc.next();
        try {
            int c = Integer.parseInt(a);
            int d = Integer.parseInt(b);
            System.out.println("Division = "+c/d);
        }catch (ArithmeticException e){
            System.out.println("b value cannot be zero");
        }catch (NumberFormatException e){
            System.out.println("Error: The string could not be parsed into a valid integer.");
        }
    }
}