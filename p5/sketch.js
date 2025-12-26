/* Draw a brown wooden boat with a white sail on top of a blue ocean
- the sky is light blue with one white cloud
- the cloud has three different sized circles overlapping each other
- the sun is a yellow circle inside a yellow-orange circle inside an orange circle in the top right corner
- the sail is a large white triangle connected to the top of the dark brown mast down to the boat
- the bat is curved at the bottom and has a dark brown rectangle for the body 
*/

function setup() {
  createCanvas(800, 600);
}

function draw() {
  // Sky
  background(135, 206, 235); // Light blue sky

  // Sun
  noStroke();
  fill(255, 165, 0); // Orange
  ellipse(700, 100, 80, 80); // Outer circle
  fill(255, 215, 0); // Yellow-orange
  ellipse(700, 100, 60, 60); // Middle circle
  fill(255, 255, 0); // Yellow
  ellipse(700, 100, 40, 40); // Inner circle

  // Cloud
  fill(255); // White cloud
  ellipse(150, 100, 60, 60); // Left circle
  ellipse(190, 80, 80, 80); // Middle circle
  ellipse(230, 100, 50, 50); // Right circle

  // Ocean
  fill(0, 105, 148); // Blue ocean
  rect(0, 400, width, 200);

  // Boat
  fill(139, 69, 19); // Dark brown boat
  beginShape();
  vertex(300, 400);
  vertex(500, 400);
  vertex(450, 450);
  vertex(350, 450);
  endShape(CLOSE);

  // Mast
  fill(101, 67, 33); // Dark brown mast
  rect(390, 250, 10, 150);

  // Sail
  fill(255); // White sail
  triangle(400, 250, 400, 400, 500, 400);
}