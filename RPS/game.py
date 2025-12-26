# create a simple rocjk-paper-scissors game
# provide a welcome message 
# get the user's choice
# get the computer's choice
# compare the 2 choices
# print the results
# ask the user it they want to play again
# say goodbye when they choose not to play again
# use one function for the game logic

import random

def determine_winner(user_choice, computer_choice):
    if user_choice == computer_choice:
        return "tie"
    elif (user_choice == 'rock' and computer_choice == 'scissors') or \
         (user_choice == 'paper' and computer_choice == 'rock') or \
         (user_choice == 'scissors' and computer_choice == 'paper'):
        return "win"
    else:
        return "lose"

def play_rps():
    choices = ['rock', 'paper', 'scissors']
    print("Welcome to Rock-Paper-Scissors!")
    
    while True:
        user_choice = input("Enter your choice (rock, paper, scissors): ").lower()
        if user_choice not in choices:
            print("Invalid choice. Please try again.")
            continue
        
        computer_choice = random.choice(choices)
        print(f"Computer chose: {computer_choice}")
        
        result = determine_winner(user_choice, computer_choice)
        if result == "tie":
            print("It's a tie!")
        elif result == "win":
            print("You win!")
        else:
            print("You lose!")

        play_again = input("Do you want to play again? (yes/no): ").lower()
        if play_again != 'yes':
            print("Goodbye!")
            break

if __name__ == "__main__":
    play_rps()