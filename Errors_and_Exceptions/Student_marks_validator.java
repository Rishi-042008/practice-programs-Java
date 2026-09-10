package com.company.Errors_and_Exceptions;

import java.util.Scanner;

public class Student_marks_validator {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);

        try {
            System.out.println("Enter Student name : ");
            String name = sc.nextLine();
            System.out.println("Enter marks");
            int marks = sc.nextInt();
            if (marks < 0 || marks > 100) {
                throw new IllegalArgumentException("Marks must be between 0 and 100");
            }
            System.out.println("Student : "+name+" , Marks : "+marks);
        }catch (NumberFormatException e){
            System.out.println("Error: Please enter a valid number");
        }catch (IllegalArgumentException e){
            System.out.println(e.getMessage());
        }
        finally {
            System.out.println("Validation completed");
        }
        sc.close();
    }
}