const EventEmitter = require("events");
const eventEmitter = new EventEmitter();

eventEmitter.on("greeting", (name) => {
  console.log(`Hello ${name}, how are you ?`);
});

eventEmitter.on("greeting", (name) => {
  console.log(`Hello ${name}, Welcome to nodejs events ?`);
});

eventEmitter.once("example", () => {
  console.log("this event is only emitted once");
});

eventEmitter.emit("greeting", "Gopal");
// eventEmitter.emit("example");
// eventEmitter.emit("example");
// eventEmitter.emit("greeting", "Mark");

const testListener = () => console.log("I am a test listener");
eventEmitter.on("test", testListener);
eventEmitter.emit("test");
eventEmitter.removeListener("test", testListener);
eventEmitter.emit("test");

console.log(eventEmitter.listeners("greeting"));
