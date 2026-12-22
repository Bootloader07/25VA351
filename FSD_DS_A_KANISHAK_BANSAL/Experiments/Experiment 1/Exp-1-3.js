console.log("start");
setTimeout(() => {
    console.log("setTimeout executed");
}, 5000);
setImmediate(() => {
    console.log("setImmediate executed");
});
process.nextTick(() => {
    console.log("process.nextTick executed");
});
console.log("end");