package com.company.Errors_and_Exceptions;

import java.util.Scanner;

public class Nested_try_catch_practice_problem {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        System.out.println("--- Welcome to the ATM ---");
        int count = 3;
        while (count>0){
            try{
                System.out.println("Enter your 4-Digit PIN Number");
                int pin = sc.nextInt();
                if (pin < 1000 || pin > 9999) {
                    count--;
                    throw new IllegalArgumentException("PIN must be 4 digits.");
                }
                System.out.println("PIN format validated.");
                try {
                    System.out.println("Enter the withdrawal amount:");
                    long amt = sc.nextLong();
                    if(amt>100000){
                        throw new IllegalArgumentException("Limit exceeded!");
                    }
                    System.out.println("Withdrawing amount:"+amt);
                }catch (IllegalArgumentException f){
                    System.out.println("Inner Catch: Transaction Denied. " + f.getMessage());
                }
            }catch (NumberFormatException e){
                System.out.println("Outer Catch: Critical Error - Invalid characters entered.");
                System.out.println(e.getMessage());
            }finally {
                System.out.println("Outer Finally: Card ejected. Thank you.");
            }
        }
    }
}
