package com.company.Multithreading;


class Mythread1 extends Thread{
    @Override
    public void run() {
        int i = 0;
        while (i<500) {
            System.out.println("My Thread1 is Running");
            System.out.println("This is thread 1");
            i++;
        }
    }
}
class Mythread2 extends Thread{
    @Override
    public void run() {
        int i = 0;
        while (i < 500) {
            System.out.println("My Thread2 is Running");
            System.out.println("This is Thread 2");
            i++;
        }
    }
}

public class Multithreadin_understanding {
    public static void main(String[] args) {
    Mythread1 t1 = new Mythread1();
    Mythread2 t2 = new Mythread2();
    t1.start();
    t2.start();
    }
}