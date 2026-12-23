function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(17, 40);
  noStroke();
  fill(0, 200, 255);
  circle(mouseX, mouseY, 40);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}