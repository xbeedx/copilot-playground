// Get the canvas and its drawing context
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const scoreDisplay = document.getElementById('score');

// Set the size of each grid cell
const grid = 20;
// Used to slow down the game loop
let count = 0;

// Snake is an array of segments, each with x and y coordinates
let snake = [{ x: 160, y: 160 }];

let obstacles = [
    { x: 100, y: 100 },
    { x: 200, y: 200 },
    { x: 300, y: 100 }
];

// Snake's movement direction (starts moving right)
let dx = grid;
let dy = 0;

// Food position
let food = { x: 320, y: 320 };

// Player's score
let score = 0;

// Returns a random integer between min (inclusive) and max (exclusive)
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

// Places food at a random position on the grid
function resetFood() {
    let valid = false;
    while (!valid) {
        food.x = getRandomInt(0, canvas.width / grid) * grid;
        food.y = getRandomInt(0, canvas.height / grid) * grid;
        valid = !snake.some(seg => seg.x === food.x && seg.y === food.y) &&
            !obstacles.some(obs => obs.x === food.x && obs.y === food.y);
    }
}

// Main game loop
function gameLoop() {
    requestAnimationFrame(gameLoop);

    // Slow down the game loop (only run logic every 4 frames)
    if (++count < 4) return;
    count = 0;

    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'gray';
    obstacles.forEach(obs => ctx.fillRect(obs.x, obs.y, grid, grid));

    // Move the snake by creating a new head based on current direction
    let head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Wrap around logic for walls
    if (head.x < 0) head.x = canvas.width - grid;
    else if (head.x >= canvas.width) head.x = 0;
    if (head.y < 0) head.y = canvas.height - grid;
    else if (head.y >= canvas.height) head.y = 0;

    snake.unshift(head);

    // Check if snake eats the food
    if (head.x === food.x && head.y === food.y) {
        score++;
        if (scoreDisplay) {
            scoreDisplay.textContent = 'Score: ' + score;
            scoreDisplay.classList.remove('pop');
            void scoreDisplay.offsetWidth; // trigger reflow
            scoreDisplay.classList.add('pop');
        }
        resetFood();
    } else {
        // Remove the tail segment if no food eaten
        snake.pop();
    }

    // Draw the food with a gradient
    let foodGradient = ctx.createRadialGradient(
        food.x + grid / 2, food.y + grid / 2, 2,
        food.x + grid / 2, food.y + grid / 2, grid / 2
    );
    foodGradient.addColorStop(0, '#ffeb3b');
    foodGradient.addColorStop(1, '#e53935');
    ctx.fillStyle = foodGradient;
    ctx.fillRect(food.x, food.y, grid, grid);

    // Draw the snake with a gradient
    snake.forEach((segment, i) => {
        let snakeGradient = ctx.createLinearGradient(
            segment.x, segment.y, segment.x + grid, segment.y + grid
        );
        snakeGradient.addColorStop(0, '#43e97b');
        snakeGradient.addColorStop(1, '#38f9d7');
        ctx.fillStyle = snakeGradient;
        ctx.fillRect(segment.x, segment.y, grid, grid);
    });

    // On game over, reset the score display
    if (
        snake.slice(1).some(seg => seg.x === head.x && seg.y === head.y) ||
        obstacles.some(obs => obs.x === head.x && obs.y === head.y)
    ) {
        alert('Game Over! Score: ' + score);
        snake = [{ x: 160, y: 160 }];
        dx = grid;
        dy = 0;
        score = 0;
        if (scoreDisplay) {
            scoreDisplay.textContent = 'Score: ' + score;
            scoreDisplay.classList.remove('pop');
            void scoreDisplay.offsetWidth; // trigger reflow
            scoreDisplay.classList.add('pop');
        }
        resetFood();
    }
}

// Listen for arrow key presses to change snake direction
document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' && dx === 0) {
        dx = -grid; dy = 0;
    } else if (e.key === 'ArrowUp' && dy === 0) {
        dx = 0; dy = -grid;
    } else if (e.key === 'ArrowRight' && dx === 0) {
        dx = grid; dy = 0;
    } else if (e.key === 'ArrowDown' && dy === 0) {
        dx = 0; dy = grid;
    }
});

// Initialize food position and start the game loop
resetFood();
requestAnimationFrame(gameLoop);