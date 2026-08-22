package com.company.Multithreading;


class MyThreadMethods1 extends Thread{
    public void run(){
        for (int i = 0; i < 100; i++) {
            //    System.out.println("I'm a thread");
            System.out.println("Thread-1");
            try {
                Thread.sleep(50);
            } catch (InterruptedException e) {
                throw new RuntimeException(e);
            }
        }

    }
}
class MyThreadMethods2 extends Thread{
    public void run(){
        for (int i = 0; i < 100; i++){
            //    System.out.println("I'm a thread");
            System.out.println("Thread - 2");
        }
    }
}
public class Thread_methods {
    public static void main(String[] args) {
        MyThreadMethods1 t1 = new MyThreadMethods1();
        MyThreadMethods2 t2 = new MyThreadMethods2();
        t1.start();
        try{
            t1.join();
        } catch (Exception e) {
            System.out.println(e);
        }
        t2.start();

    }
}