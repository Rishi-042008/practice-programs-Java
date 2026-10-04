package com.company.AdvanceJavaPart1;

import java.util.*;

public class LinkedListLearning {
    public static void main(String[] args){


        LinkedList<Integer> l1 = new LinkedList<>();
        LinkedList<Integer> l2 = new LinkedList<>();

        l2.add(15);
        l2.add(18);
        l2.add(19);

        l1.add(5);
        l1.add(6);
        l1.add(2, 8);
        l1.add(0 , 7);
        l1.addLast(10);
        l1.addFirst(1);

        System.out.println("Containing element :"+l1.contains(9));
        System.out.println("Index of the element :"+l1.indexOf(6));
        System.out.println("L1 = "+l1);
        Iterator<Integer> l3 = l1.iterator();
        ArrayList<Integer> l4 = new ArrayList<>(l1);

        while (l3.hasNext()){
            int x = l3.next();
            System.out.println(x);
        }
        System.out.println(l4);
    }
}