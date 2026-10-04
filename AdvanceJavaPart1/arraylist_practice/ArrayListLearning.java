package com.company.AdvanceJavaPart1.arraylist_practice;

import java.util.*;

public class ArrayListLearning {
    public static void main(String[] args) {


        ArrayList<Integer> l1 = new ArrayList<>();
        ArrayList<Integer> l2 = new ArrayList<>(5);

        l1.add(1);
        l1.add(2);
        l1.add(3);
        l1.add(4);
        l1.add(3 , 5);// Adds element to a specific position
        l1.add(3,6);
        l1.add(5);

        // Here the elements for new arraylist is added and it is printed in l1 using addAll() function
        l2.add(15);
        l2.add(16);
        l2.add(17);
        l2.add(18);
        l2.add(19);
        l1.addAll(l2);

//        l1.clear();//clears the list
        for(int i = 0 ; i < l1.size() ; i++){
            System.out.println(l1.get(i));
        }

        System.out.println("TO check the element is present or not we use contains() method ::::"+l1.contains(15));
        System.out.println("To get the element index we use indexof() "+l1.indexOf(4));
        System.out.println("To get the element index from last we use lastindexof() "+l1.lastIndexOf(5));
//        To increase the capacity of the arrylist
        l2.ensureCapacity(10);
        l2.add(20);
        l2.add(21);
        l2.add(22);
        System.out.println("The increased capacity of l2 is ");
        for(int i = 0; i<l2.size(); i++){
            System.out.print(l2.get(i)+",");
        }
        System.out.println("Using remove() function to remove an element :");
        // To remove an element from a particular position we use remove(int index)
        l2.remove(0);
        for(int i = 0; i<l2.size(); i++){
            System.out.print(+l2.get(i)+",");
        }
        // set() is the fuction used to add an element to a particular place
        System.out.println();
        System.out.println("set() is the fuction used to add an element to a particular place");
        l2.set(0,14);
        for(int i = 0; i<l2.size(); i++){
            System.out.print(l2.get(i)+",");
        }
        System.out.println();
//        to reverse the list
        Collections.reverse(l2);
        System.out.println("Reversed list is ");
        for(int i = 0; i<l2.size(); i++){
            System.out.print(l2.get(i)+",");
        }
        System.out.println();
//        to get the max and min in arraylist is given by
        System.out.println("Max element is :"+ Collections.max(l2));
        System.out.println("Min element is :"+ Collections.min(l2));
    }
}