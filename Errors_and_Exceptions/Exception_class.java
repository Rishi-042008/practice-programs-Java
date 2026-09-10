package com.company.Errors_and_Exceptions;

import java.util.Scanner;

// It is the custom
class MyException extends Exception{
    @Override
    public String toString() {
        return " I'm to string";
    }

    @Override
    public String getMessage() {
        return " I get message";
    }
}
public class Exception_class {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        if(a<99){
            try {
                throw new MyException();
                //throw new ArithmeticException("This is an exception");
            }catch (Exception e){
                System.out.println(e.getMessage());
                System.out.println(e.toString());
                System.out.println(e);
                e.printStackTrace();
                System.out.println("Finished");
            }
            System.out.println("Yes Finished");
        }
    }
}