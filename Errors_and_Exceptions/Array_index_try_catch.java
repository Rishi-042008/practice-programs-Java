package com.company.Errors_and_Exceptions;

import java.util.Scanner;

public class Array_index_try_catch {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        int [] arr = {5,4,3,2,1};
        System.out.println("Enter the index of the array");
        int index = sc.nextInt();

        try {
            System.out.println("The Indexed element is : "+arr[index]);
        }catch (ArrayIndexOutOfBoundsException e){
            System.out.println("Invalid Index!");
            System.out.println(e.getMessage());
        }
        sc.close();
    }
}