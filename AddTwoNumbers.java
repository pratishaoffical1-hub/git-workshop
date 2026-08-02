import java.util.Scanner;

public class AddTwoNumbers {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Input two numbers
        System.out.print("Enter first number: ");
        int num1 = sc.nextInt();

        System.out.print("Enter second number: ");
        int num2 = sc.nextInt();

        
        int sum = num1 + num2;
        int Sub =num1 -num2;
        int mul =num1 * num2;
        int divide =num2/num1;

     
        System.out.println("Sum = " + sum);
        System.out.println("Subtraction = " + Sub);
        System.out.println("Multiply = " + mul);
        System.out.println("Divide = " + divide);


        sc.close();
    }
}