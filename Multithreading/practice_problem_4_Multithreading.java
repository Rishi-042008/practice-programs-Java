package com.company.Multithreading;

import javax.crypto.Mac;

class Machine{
    private int cup_number;
    private boolean isCoffee = false;

    public synchronized void makeCoffee(int cup_number){
        while (isCoffee){
            try {
                wait();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
        this.cup_number=cup_number;
        isCoffee=true;
        System.out.println("Coffee Ready "+cup_number);
        notify();
    }
    public synchronized int TakeCoffee(){
        while (!isCoffee){
            try {
                wait();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
        isCoffee=false;
        System.out.println("Customer took "+cup_number);
        notify();
        return cup_number;
    }
}

class CoffeeMachine extends Thread{
    private Machine machine;
    public CoffeeMachine(Machine Cufmachine){
        this.machine = Cufmachine;
    }
    public void run(){
        for(int i = 1; i<=20 ; i++){
            machine.makeCoffee(i);
            try {
                Thread.sleep(600);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
    }
}
}

class CustomerCup extends Thread{
    private Machine machine;
    public CustomerCup(Machine Customer){
        this.machine = Customer;
    }

    public void run(){
        for(int i = 1; i<=20 ; i++){
            machine.TakeCoffee();
            try {
                Thread.sleep(900);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
    }
}


public class practice_problem_4_Multithreading {
    public static void main(String[] args){

        Machine machine = new Machine();

        CoffeeMachine barista = new CoffeeMachine(machine);
        CustomerCup customer = new CustomerCup(machine);

        barista.start();
        customer.start();

        try {
            barista.join();
            customer.join();
        } catch (InterruptedException e) {
            e.printStackTrace();
        }

        System.out.println("All coffee served");

    }
}