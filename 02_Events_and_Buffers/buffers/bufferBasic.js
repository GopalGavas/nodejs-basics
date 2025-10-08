import { Buffer } from "node:buffer";
// const buf = Buffer.alloc(4);
// console.log(buf);

// const buf = Buffer.from("Buffers in Nodejs");
// console.log(buf);
// console.log(buf.toString());

// const buf2 = Buffer.allocUnsafe(10);
// console.log(buf2);

// const buf = Buffer.alloc(10);
// buf.write("Hello");
// console.log(buf.toString());

// const buf = Buffer.from("Chai aur Code");
// console.log(buf.toString());
// console.log(buf.toString("utf-8", 0, 4));

// const buf = Buffer.from("Chai aur Code");
// console.log(buf);
// buf[0] = 0x4f;
// console.log(buf);
// console.log(buf.toString());

const buf1 = Buffer.from("Chai aur");
const buf2 = Buffer.from(" Code");
const merged = Buffer.concat([buf1, buf2]);
console.log(merged.toString());
console.log(merged.length);
