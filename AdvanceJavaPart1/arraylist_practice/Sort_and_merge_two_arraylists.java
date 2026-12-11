package com.company.AdvanceJavaPart1.arraylist_practice;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

public class Sort_and_merge_two_arraylists {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the number of arraylist for 1 : ");
        int n1 = sc.nextInt();
        System.out.println("Enter the number of arraylist for 2 : ");
        int n2 = sc.nextInt();
        Removing_duplicates_using_arraylist obj = new Removing_duplicates_using_arraylist();
        System.out.println("Enter elements or array 1 here :");
        ArrayList<Integer> a = obj.inputArraylistElements(n1);
        System.out.println("Enter elements or array 2 here :");
        ArrayList<Integer> b = obj.inputArraylistElements(n2);
        a.addAll(b);
        Collections.sort(a);
        System.out.println(a);
    }
}
