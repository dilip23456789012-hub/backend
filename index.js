
console.log("hello world");
console.log("dilip kumar");
console.log("3+6=", 3 + 6);
console.log("this is my first javasrcipt");
console.log("This is an error message");

const EventEmitter = require("events");
const eventEmitter = new EventEmitter();

eventEmitter.on("lunch", () => {
    console.log("Welcome");
});

eventEmitter.emit("lunch");
eventEmitter.emit("lunch"); 

console.log("free memory:"+os.freemem());
console.log("total memory:",+os.totalmem());
console.log("platform :",+os.platform());

