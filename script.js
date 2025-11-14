const DURATION = {
  red: 5000,
  redYellow: 1200,
  green: 4000,
  yellow: 1400,
};

const redEl = document.getElementById("red");
const yellowEl = document.getElementById("yellow");
const greenEl = document.getElementById("green");

let timer = null;
let running = false;

function setLamps({ red = false, yellow = false, green = false }) {
  redEl.classList.toggle("on", red);
  yellowEl.classList.toggle("on", yellow);
  greenEl.classList.toggle("on", green);
  redEl.setAttribute("aria-hidden", (!red).toString());
  yellowEl.setAttribute("aria-hidden", (!yellow).toString());
  greenEl.setAttribute("aria-hidden", (!green).toString());
}

const order = ["red", "redYellow", "green", "yellow"];

let idx = 0;

const states = {
  red() {
    setLamps({ red: true, yellow: false, green: false });
    return DURATION.red;
  },
  redYellow() {
    setLamps({ red: true, yellow: true, green: false });
    return DURATION.redYellow;
  },
  green() {
    setLamps({ red: false, yellow: false, green: true });
    return DURATION.green;
  },
  yellow() {
    setLamps({ red: false, yellow: true, green: false });
    return DURATION.yellow;
  },
};

function step() {
  const key = order[idx];
  const delay = states[key]();
  idx = (idx + 1) % order.length;
  timer = setTimeout(() => {
    if (running) step();
  }, delay);
}

function reset() {
  clearTimeout(timer);
  idx = 0;
  running = true;
  step();
}

reset();