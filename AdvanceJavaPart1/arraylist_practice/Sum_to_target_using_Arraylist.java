package com.company.AdvanceJavaPart1.arraylist_practice;

import java.util.ArrayList;
import java.util.Scanner;

public class Sum_to_target_using_Arraylist {
public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    System.out.println("Enter the number of arraylist elements : ");
    int n = sc.nextInt();
    System.out.println("Enter the target output you need");
    int target_output = sc.nextInt();
    Removing_duplicates_using_arraylist obj = new Removing_duplicates_using_arraylist();
    ArrayList<Integer> InputList = obj.inputArraylistElements(n);
    System.out.println("The pairs are :");
    for(int i = 0 ; i < InputList.size() ; i++){
        for(int j = i+1 ; j < InputList.size() ; j++ ){
            if(InputList.get(i) + InputList.get(j) == target_output){
                System.out.println("("+InputList.get(i)+","+InputList.get(j)+")");
            }
        }
    }
    }
}
