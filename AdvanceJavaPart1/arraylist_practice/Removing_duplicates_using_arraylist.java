package com.company.AdvanceJavaPart1.arraylist_practice;

import java.util.ArrayList;
import java.util.Scanner;

public class Removing_duplicates_using_arraylist {
    Scanner sc = new Scanner(System.in);
    public ArrayList<Integer> inputArraylistElements(int n){
        ArrayList<Integer> UserInput = new ArrayList<>(n);
        System.out.println("Enter the elements of the arraylist here :");
        for (int i = 0 ; i < n ; i++){
            UserInput.add(sc.nextInt());
        }
        return UserInput;
    }
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the number of Arraylist elements :");
        int n = sc.nextInt();
        Removing_duplicates_using_arraylist obj = new Removing_duplicates_using_arraylist();

        ArrayList<Integer> list = obj.inputArraylistElements(n);

        for(int i = 0; i < list.size() ; i++){
            for (int j = i+1; j<list.size()  ; j++){
                if(list.get(i).equals(list.get(j))){
                    list.remove(j);
                    j--;
                }
            }
        }
        for(int i = 0 ; i < list.size() ; i++){
            System.out.println(list.get(i));
        }
    }
}
