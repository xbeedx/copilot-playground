## write a function that generates a fibonacci sequence of n numbers and prints it out

def fibonacci_sequence(n):
    first, second = 0, 1
    for _ in range(n):
        print(first)
        first, second = second, first + second

fibonacci_sequence(10)