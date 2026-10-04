package com.company.AdvanceJavaPart1.arraylist_practice;

import java.util.*;
public class Rotating_arraylist_by_K_positions {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the number of arraylist elements : ");
        int n = sc.nextInt();
        System.out.println("Enter number of position you need to shift:");
        int K = sc.nextInt();
        Removing_duplicates_using_arraylist obj = new Removing_duplicates_using_arraylist();
        ArrayList<Integer> InputList = obj.inputArraylistElements(n);
        K = K % InputList.size();

        for(int i = 0 ; i < K ; i++){
            int last = InputList.get(InputList.size()-1);
            InputList.remove(InputList.size()-1);
            InputList.add(0,last);
        }
        for(int i = 0 ; i<InputList.size(); i++){
            if(i==n-1){
                System.out.println(InputList.get(i));
            }else {
                System.out.print(InputList.get(i) + ",");
            }
        }
    }
}