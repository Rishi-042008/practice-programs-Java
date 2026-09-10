package com.company.Errors_and_Exceptions;

import java.util.Scanner;

public class Division_try_catch {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the value of a: ");
        int a = sc.nextInt();
        System.out.println("Enter the value of b: ");
        int b = sc.nextInt();

        try {
            System.out.println("Division of two numbers = "+a/b);
        }catch (ArithmeticException e){
            System.out.println("Value of b cannot be zero");
            System.out.println(e.getMessage());
        }
        sc.close();
    }
}