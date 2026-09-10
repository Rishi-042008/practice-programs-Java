package com.company.Errors_and_Exceptions;

import java.util.Scanner;

public class Handling_specific_Exceptions {
    public static void main(String[] args){
      int [] marks = new int[3];
      marks[0]=50;
      marks[1]=56;
      marks[2]=35;
      Scanner sc = new Scanner(System.in);
        System.out.println("Enter The array index :");
        int ind = sc.nextInt();

        System.out.println("Enter The number you want to divide the value with :");
        int number = sc.nextInt();

        try {
            System.out.println("The value at array index entered is : "+marks[ind]);
            System.out.println("The value of array value/number is : "+marks[ind]/number);
        } catch (ArithmeticException e) {
            System.out.println("ArithmeticException occurred!");
            System.out.println(e);
        }
        catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("ArrayIndexOutOfBoundsException occurred!");
            System.out.println(e);
        } catch (Exception e) {
            System.out.println("Some exception occurred!");
            System.out.println(e);
        }
    }
}