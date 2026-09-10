package com.company.Errors_and_Exceptions;

public class Finally_Block {
    public static int greet(){
        try{
            int a = 5;
            int b = 0;
            int c  = a/b;
            return c;
        } catch (Exception e) {
            System.out.println(e);
        }
        finally {
            System.out.println("Cleaning up resources..... This is the end of the program");//It excecutes always even the program is incorrect
        }
        return -1;
    }
    public static void main(String[] args){
        int k = greet();
        System.out.println(k);
        int a = 7;
        int b = 9;
        while(true){
            try{
                System.out.println(a/b);
            } catch (Exception e) {
                System.out.println("Exception" + e);
                break;
            }finally {
                System.out.println("I'm finally for the value of b = "+b);
            }
            b--;
        }
        try{
            System.out.println(50/3);
        }finally {
            System.out.println("If there is error or not in program this will excecute ");
        }
    }
}