package com.company.Multithreading;

/*
class MyThr extends Thread{
    public MyThr(String name){
        super(name);
    }
    public void run(){
        //while (true){
        //    System.out.println("I'm a thread");
        //}
        System.out.println(getName());
    }
}
public class Thread_constructor {
    public static void main(String[] args){
        MyThr t1 = new MyThr("Raj");
        MyThr t2 = new MyThr("Ram Charan");
        t1.start();
        t2.start();
        System.out.println(t1.getId());
        System.out.println(t1.getName());
        System.out.println(t2.getId());
        System.out.println(t2.getName());
    }
}*/


class MyThr extends Thread {
    public MyThr(String name , Runnable r){
        super(r, name);
    }

    public void run(){
        System.out.println("Thread " + getName() +" is starting");
        super.run();
        System.out.println("Thread " + getName() +" is ending");
    }

}
public class Thread_constructor {

    public static void main(String[] args){
        Runnable myrunnable = new Runnable() {
            @Override
            public void run() {
                System.out.println("The runnable is running");
            }
        };
        MyThr t1 = new MyThr("Raj",myrunnable);
        t1.start();
    }
}

/*
class ThrRn extends Thread{
    public ThrRn(String name , Runnable a) {
        super(a, name);
    }
    public void run(){
        System.out.println("This is " + getName());
        super.run();
    }
}
public class Thread_constructor {
    public static void main(String[] args){
        Runnable runnable = new Runnable() {
            @Override
            public void run() {
                System.out.println("This is Runnable");
            }
        };
        ThrRn t1 = new ThrRn("Thread",runnable);
        t1.start();
    }
}*/