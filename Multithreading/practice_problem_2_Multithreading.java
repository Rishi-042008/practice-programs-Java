package com.company.Multithreading;

class SharedBuffer {
    private int value;
    private boolean isproduced = false;

    public synchronized void produce(int value) {
        while (isproduced) {
            try {
                wait();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
        this.value = value;
        isproduced = true;
        System.out.println("Produced: " + value);
        notify();
    }

    public synchronized int consume() {
        while (!isproduced) {
            try {
                wait();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
        isproduced = false;
        System.out.println("Consumed: " + value);
        notify();
        return value;
    }
}

class Producer extends Thread {
    public SharedBuffer buffer;

    public Producer(SharedBuffer buffer) {
        this.buffer = buffer;
    }

    public void run() {
        for (int i = 1; i <= 10; i++) {
            buffer.produce(i);
            try {
                Thread.sleep(700);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
    }
}

class Consumer extends Thread {
    public SharedBuffer buffer;

    public Consumer(SharedBuffer buffer) {
        this.buffer = buffer;
    }

    public void run() {
        for (int i = 1; i <= 10; i++) {
            buffer.consume();
            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
    }
}

public class practice_problem_2_Multithreading {
    public static void main(String[] args) {
        SharedBuffer buffer = new SharedBuffer();

        Producer pro = new Producer(buffer);
        Consumer con = new Consumer(buffer);

        pro.start();
        con.start();

        try {
            pro.join();
            con.join();
        } catch (InterruptedException e) {
            e.printStackTrace();
        }

        System.out.println("Producer Consumer completed");
    }
}