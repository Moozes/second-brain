import { Buffer } from "node:buffer";


// NOTE: buffer is a fixed width array of bytes, if you write into a 3 bytes buffer "hello" it will only capture "hel"

// initialize a buffer with a static value
let buf: Buffer<ArrayBuffer> | null = Buffer.alloc(26, 97, "utf8") // 26 bytes all filled with 97
// initialize a buffer from an iterable
buf = Buffer.from([97, 255, 256]) // 256 will be truncated or modulo with 255, so it will be 0
buf = Buffer.from([240, 159, 152, 128]) // this is a single emoji, in utf8 emojis are represented in 4 bytes
buf = Buffer.from([240, 159, 152, 128]) // here we are giving the bytes directly no encoding needed, this is created in memroy as is
buf = Buffer.from("abc", "utf8") // but here we are giving text and JS need to know how to encode it



// write into a buffer
buf[0] = 97 // this is the decimal value for "a"
buf.write("hello") // will only capture the original buffer size (if 3 bytes then "hel")
// read from a buffer
const first_byte = buf[0]; // a buffer is just an array of bytes, you can either read the raw byte
const first_char = buf.toString("utf8")[0] // or decode that byte into string
const all = buf.toString("utf8") 

// free the buffer from memory because it is created outside the V8 heap
buf = null // the Garbage collector will do the cleaning if we remove references to the buffer 
