package com.company.Multithreading;


class TicketCounter{
    private int ticketnumber;
    private boolean isAvailable = false;

    public synchronized void addticket(int ticketnumber){
        while (isAvailable){
            try{
                wait();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
        this.ticketnumber=ticketnumber;
        isAvailable=true;
        System.out.println("Ticket added "+ticketnumber);
        notify();
    }
    public synchronized int buyticket(){
        while (!isAvailable){
            try{
                wait();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
        isAvailable=false;
        System.out.println("Ticket bought "+ticketnumber);
        notify();
        return ticketnumber;
    }
}

class BookingAgent extends Thread{
    private TicketCounter counter;
    public BookingAgent(TicketCounter counter){
        this.counter=counter;
    }

    public void run(){
        for(int i = 1 ; i<= 10 ;i++){
            counter.addticket(i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
    }
}


class Customer extends Thread{
    private TicketCounter counter;
    public Customer(TicketCounter counter){
        this.counter=counter;
    }

    public void run(){
        for(int i = 1 ; i<= 10 ;i++){
            counter.buyticket();
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
    }
}
public class practice_problem__3__Multithreading {
    public static void main(String[] args){
        TicketCounter RRR = new TicketCounter();

        BookingAgent agent = new BookingAgent(RRR);
        Customer fans = new Customer(RRR);

        agent.start();
        fans.start();

        try {
            agent.join();
            fans.join();
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
        System.out.println("All tickets sold.");
    }
}