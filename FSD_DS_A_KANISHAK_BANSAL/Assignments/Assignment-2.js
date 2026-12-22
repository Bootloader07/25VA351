const EventEmitter = require("events");
const studentactivity = new EventEmitter();

studentactivity.on("login", (name) => {
    console.log(name + " logged successfully");
});
studentactivity.on("assignment", (name) => {
    console.log(name + " assignment submitted");
});
studentactivity.on("logout", (name) => {
    console.log(name + " is logged out");
});
studentactivity.on("exit", (name) => {
    console.log(name + " is exiting application");
});
studentactivity.emit("login" , "Kanishak");
studentactivity.emit("assignment" , "Kanishak");
studentactivity.emit("logout" , "Kanishak");
studentactivity.emit("exit" , "Kanishak");