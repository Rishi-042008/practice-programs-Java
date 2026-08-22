package com.company.Multithreading;


class Thread_1 extends Thread{
    public void run(){
        for(int i=1;i<=20;i++){
            if(i%2!=0){
                System.out.println("Thread-1(odd) = "+i);
            }
            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                throw new RuntimeException(e);
            }
        }
    }
}
class Thread_2 extends Thread{
    public void run(){
        for(int i=1;i<=20;i++){
            if(i%2==0){
                System.out.println("Thread-2(even) = "+i);
            }
            try {
                Thread.sleep(700);
            } catch (InterruptedException e) {
                throw new RuntimeException(e);
            }
        }

    }
}
class Thread_3 extends Thread{
    public void run(){
        for(int i=1;i<=10;i++) {
            System.out.println("Thread-3(squares) = "+i*i);
            try {
                Thread.sleep(300);
            } catch (InterruptedException e) {
                throw new RuntimeException(e);
            }
        }
    }
}
public class practice_problem_1_multithreading {
    public static void main(String[] args){
        Thread_1 t1 = new Thread_1();
        Thread_2 t2 = new Thread_2();
        Thread_3 t3 = new Thread_3();

        t1.start();
        t2.start();
        t3.start();

        try{
            t1.join();
            t2.join();
            t3.join();
        } catch (InterruptedException e) {
            e.printStackTrace();
        }

        System.out.println("All threads are completed");
    }
}