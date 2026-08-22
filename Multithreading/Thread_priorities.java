package com.company.Multithreading;

class MyThr1 extends Thread{
    public MyThr1(String name){
        super(name);
    }
    public void run(){
        int i = 0;
        while (i<=1000){
        //    System.out.println("I'm a thread");
            System.out.println(getName());
            i++;
        }

    }
}
public class Thread_priorities {
    public static void main(String[] args){
        MyThr1 t1 = new MyThr1("Raj");
        MyThr1 t2 = new MyThr1("Rishi");
        MyThr1 t3 = new MyThr1("Rahul");
        MyThr1 t4 = new MyThr1("Ramesh + (Most Important)");
        MyThr1 t5 = new MyThr1("Rajath");
        t4.setPriority(Thread.MAX_PRIORITY);
        t1.setPriority(Thread.MIN_PRIORITY);
        t3.setPriority(Thread.MIN_PRIORITY);
        t2.setPriority(Thread.MIN_PRIORITY);
        t5.setPriority(Thread.MIN_PRIORITY);
        t1.start();
        t2.start();
        t3.start();
        t4.start();
        t5.start();

    }
}
