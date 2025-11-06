//practice 21
function call(message, callback) {
    setTimeout(() => {
        callback(message);
    }, 2000);
}

call("hello", (mess) => console.log(mess))