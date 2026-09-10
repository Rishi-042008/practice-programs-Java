package com.company.Errors_and_Exceptions;

import java.util.Scanner;

public class practice_set_Errors_and_Exception {
    public static class MaxRetriesException extends Exception{
        public String tostring(){
            return "Max retries reached!";
        }
    }
        public static void meth() throws MyException {
            int[] arr = new int[5];
            arr[0] = 5;
            arr[1] = 10;
            arr[2] = 15;
            arr[3] = 20;
            arr[4] = 25;
            int i = 0;
            while (i < 5) {
                System.out.println("Enter the value of the index");
                Scanner sc = new Scanner(System.in);
                try {
                    int index = sc.nextInt();
                    System.out.println("The value of marks[index] is " + arr[index]);
                    break;
                } catch (Exception e) {
                    i++;
                    System.out.println("Invalid Index");
                }
            }
            if (i >= 5) {
                throw new MyException();
            }
        }

    public static void main(String[] args) throws MaxRetriesException{
        //Write a program to demonstrate all the three types of errors
        //Syntax error - int a = 7
        // Logical error - int age = 78;
        //int year_born = 2000-78; because to get the year born you need to minus the age with current year
        //Runtime error - System.out.println(6/0);






        //Write a program that prints "HaHa" during Arithemetic exception and "HeHe" during an Illegal argument exception
        /*Scanner sc = new Scanner(System.in);
        System.out.println("Enter the value of a and b");
        int a = sc.nextInt();
        int b = sc.nextInt();
        try{
            int c = a/b;
            if (b < 0) {
                throw new IllegalArgumentException();
            }
        } catch (ArithmeticException e) {
            System.out.println("HaHa");
        } catch (IllegalArgumentException e) {
            System.out.println("HeHe");
        }*/







        //Write a program that allows you to keep accessing an array until a valid index is given . If max retries exceed 5 print "Error"

        /*int [] arr = new int[5];
        arr[0] = 5;
        arr[1] = 10;
        arr[2] = 15;
        arr[3] = 20;
        arr[4] = 25;
        int i = 0;
        while (i<5){
            System.out.println("Enter the value of the index");
            Scanner sc = new Scanner(System.in);
            try {
                int index = sc.nextInt();
                System.out.println("The value of marks[index] is "+arr[index]);
                break;
            } catch (Exception e) {
                i++;
                System.out.println("Invalid Index");
            }
        }
        if(i>=5) {
            throw new MaxRetriesException();
        }*/

        try {
            meth();
        }catch (MyException e){
            System.out.println(e);
        }

    }
}