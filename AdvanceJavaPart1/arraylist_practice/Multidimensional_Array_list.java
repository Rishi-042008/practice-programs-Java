package com.company.AdvanceJavaPart1.arraylist_practice;

import java.util.ArrayList;
import java.util.Scanner;

public class Multidimensional_Array_list {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<ArrayList<Integer>> list = new ArrayList<>(3);

        for (int i = 0; i < 3; i++) {
            list.add(new ArrayList<>(3));
        }
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                list.get(i).add(sc.nextInt());
            }
        }
        System.out.println(list);
    }
}
