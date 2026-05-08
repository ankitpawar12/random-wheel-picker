// RandomPicker.java
import java.util.ArrayList;
import java.util.Random;
import java.util.Scanner;

public class RandomPicker {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> names = new ArrayList<>();

        System.out.println("=== Random Picker App ===");

        System.out.print("How many names do you want to enter? ");
        int n = sc.nextInt();
        sc.nextLine();

        for (int i = 0; i < n; i++) {
            System.out.print("Enter name " + (i + 1) + ": ");
            names.add(sc.nextLine());
        }

        Random random = new Random();
        int index = random.nextInt(names.size());

        System.out.println("\n🎉 Randomly Selected Name: " + names.get(index));

        sc.close();
    }
}