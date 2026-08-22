package com.company.Multithreading;

class Morning extends Thread{
    public void run(){
        for(int i=0;i<500;i++) {
            System.out.println("Good Morning");
        }
    }
}
class Welcome extends Thread{
    public void run(){
        for(int i=0;i<500;i++) {
            try {
                Thread.sleep(200);
            } catch (Exception e) {
                System.out.println(e);
            }
            System.out.println("Welcome");
        }
    }
}
public class Practice_set_Multithreading {
    public static void main(String[] args){
        Morning m = new Morning();
        //m.setPriority(6);
        Welcome w = new Welcome();
        //w.setPriority(9);
        System.out.println(m.getPriority());
        System.out.println(w.getPriority());
        System.out.println(m.getState());
        m.start();
        w.start();
        System.out.println(m.getState());
        System.out.println(Thread.currentThread().getState());
    }
}
