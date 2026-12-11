package com.company.Errors_and_Exceptions;


import java.util.Scanner;
public class Throw_keyword {
    public static int validateMarks(int marks) throws IllegalArgumentException{
        if(marks < 0 || marks >100){
            throw new IllegalArgumentException("Marks must be between 0 and 100");
        }
        else {
            return marks;
        }
    }
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the Marks : ");
        try {
            int marks = validateMarks(sc.nextInt());
            System.out.println("Marks = "+marks);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
        sc.close();
    }
}