package com.company.Errors_and_Exceptions;
/*Excercise : You have to create a custom calculator with following operations:

    1.+ -> Addition
    2.- -> substraction
    3.* -> multiplication
    4./ -> division

    which throws the following exceptions :
    1.Invalid input Exception ex:8 & 9
    2.Cannot divide by 0 Exception
    3.Max Input Exception if any of the inputs is greater than 100000*/


import java.util.InputMismatchException;
import java.util.Scanner;

class InvalidChoice extends Exception{
    public String toString(){
        return "Invalid Choice, Select the correct one \n 1.Addition \n 2.Substraction \n 3.Multiplication \n 4.Division";
    }
}
class MaxInputException extends Exception{
    public String toString(){
        return "The Input must be lesser than 1,00,000";
    }
}
class MaxMultiplierException extends Exception{
    public String toString(){
        return "The Input must be lesser than 7000";
    }
}
public class Excercise_errors_exception {
    public static int[] getInputs(Scanner sc) throws MaxInputException{
        System.out.println("Enter the value of a :");
        int a = sc.nextInt();
        System.out.println("Enter the value of b : ");
        int b = sc.nextInt();
        if(a>100000 || b>100000){
            throw new MaxInputException();
        }
        return new int[]{a,b};
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean selection = true;
        System.out.println("Enter the choice between 1-4 where \n 1.Addition \n 2.Substraction \n 3.Multiplication \n 4.Division");
        while (selection) {
            try {
                int choice = sc.nextInt();
                if (choice > 4 || choice < 0) {
                    throw new InvalidChoice();
                }
                else {
                    selection = true;
                    switch (choice){
                        case 1:{
                            int[] nums = getInputs(sc);
                            System.out.println("Addition = " + (nums[0] + nums[1]));
                            break;
                        }
                        case 2:{
                            int[] nums = getInputs(sc);
                            System.out.println("Substraction = " + (nums[0] - nums[1]));
                            break;
                        }
                        case 3:{
                            int[] nums = getInputs(sc);
                            if(nums[0]>7000 || nums[1]>7000){
                                throw new MaxMultiplierException();
                            }
                            System.out.println("Multiplication = "+(nums[0] * nums[1]));
                            break;
                        }
                        case 4:{
                            int[] nums = getInputs(sc);
                            if(nums[1]==0){
                                throw new ArithmeticException("The Divisor cannot be Zero");
                            }
                            System.out.println("Division = " + (nums[0] / nums[1]));
                            break;
                        }
                        case 0: {
                            System.out.println("Exiting...");
                            selection = false;
                            break;
                        }
                    }
                }

            } catch (InvalidChoice | InputMismatchException | MaxInputException | ArithmeticException | MaxMultiplierException e) {
                if(e instanceof InputMismatchException){
                    System.out.println("Invalid input! Please enter a number.");
                    sc.nextLine();
                    break;
                }
                System.out.println(e);
            }
        }
    }
}