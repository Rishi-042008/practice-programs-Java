package com.company.Errors_and_Exceptions;

import java.util.Scanner;

public class Division_with_throws {
    public static int divide(int a, int b) throws ArithmeticException{
        return a / b;
    }
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the value of a: ");
        int a = sc.nextInt();
        System.out.println("Enter the value of b: ");
        int b = sc.nextInt();
        try {
            System.out.println("Divide of two numbers = "+divide(a,b));
        } catch (ArithmeticException e) {
            System.out.println(e.getMessage());
        }

    }
}