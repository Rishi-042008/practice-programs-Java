package com.company.Multithreading;

import java.util.concurrent.RunnableFuture;
//Create the bullet
class MyThreadRunnable1 implements Runnable{
    public void run(){
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
        System.out.println("I am thread 1 not a threat 1");
    }
}
class MyThreadRunnable2 implements Runnable{
    public void run(){
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
        System.out.println("I am thread 2 not a threat 1");
    }
}

public class Multithreading2_understanding {
    public static void main(String[] args){
        //load the bullet
        MyThreadRunnable1 bullet1 = new MyThreadRunnable1();
        //put bullet into the gun
        Thread gun1 = new Thread(bullet1);

        MyThreadRunnable2 bullet2 = new MyThreadRunnable2();
        Thread gun2 = new Thread(bullet2);
        //Pull the trigger
        gun1.start();
        gun2.start();
    }
}