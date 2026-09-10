package com.company.Errors_and_Exceptions;

class NegativeRadiusException extends Exception{
    public String tostring(){
        return "Radius Cannot be negative!";
    }
}
public class Throw_Throws {

    public static double area(int r) throws NegativeRadiusException{
        if(r<0){
            throw new NegativeRadiusException();
        }
        double result = Math.PI * r * r;
        return result;
    }
//    public static int divide(int a, int b) throws ArithmeticException{/*here */
//        int result = a/b;
//        return result;
//    }
    public static void main(String[] args){
        try {
//            int c = divide(5,0);
//            System.out.println(c);
            double area = area(6);
            System.out.println("Area of the Circle is "+ area);
        } catch (NegativeRadiusException e /*| ArithmeticException e*/) {
            System.out.println("Exception");
        }

    }
}