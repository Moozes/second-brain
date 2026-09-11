/**
 * from bare memory to network server, not probably will not be creating any of these we will just be consuming them
 * Buffer           is a fixed array of bytes in memory
 * EventEmitter     is a design pattern that lets objects inform  other objects of events
 * Stream           (also an EventEmitter) is the conveyer belt that splits the data into chunks (events: data, end, error)
 * net.createServer() or new net.Server() (also an EventEmitter) handles creating a tcp connection (events: connect)
 *                  when a connection happens the server gives you a Socket
 * net.Socket       is a Duplex Stream (also an EventEmitter) (events: data)
 * net.CreateServer is the server (listener) and net.Socket (communicator) is the client
 */


import {EventEmitter} from "node:events";

const myEmitter = new EventEmitter();


myEmitter.on("end", () => {
    console.log("Ok we have ended 1")
})
myEmitter.on("end", () => {
    console.log("Ok we have ended 1")
})
myEmitter.on("start", () => {
    console.log("Ok lets start 1")
})

myEmitter.emit("start")
myEmitter.emit("end")


// all writable streams usually go like this
const myStream = getWritableStreamSomehow();
myStream.write("some data")
myStream.write("some more data")
myStream.end("done writing data")


// readable stream can operate in 2 modes, flow and pause
// in flow mode data is provided by the system as soon as it is available
// in pause mode you have to call stream.read() to read the next chunk
// all readable streams start in pause mode and can be turned to flow mode by adding listeners to "data" event or calling stream.resume()
// there are also some wierd rules that switch between flow and pause mode
// nodejs has alot of ways to read streams, the important thing is to use only one, do not combine them, do not use: on('data'), on('readable'), pipe() together for example
// there is also a concept of "draining the stream", read the rest of the stream when it is stopped or paused due to an error 


// --understand what piping is in streams, and the overwhelmed writable stream problem--
import net from 'node:net';
const server = net.createServer((c) => {
  // 'connection' listener.
  console.log('client connected');
  c.on('end', () => {
    console.log('client disconnected');
  });
  c.write('hello\r\n');
  c.pipe(c);
});
server.on('error', (err) => {
  throw err;
});
server.listen(8124, () => {
  console.log('server bound');
});


// this examples does not use stream.pipe(), it shows what pipe does under the hood
const net = require('net');

const server = net.createServer((c) => {
  console.log('client connected');
  
  c.on('end', () => {
    console.log('client disconnected');
  });

  c.write('hello\r\n');

  // 1. MANUALLY LISTEN FOR INCOMING DATA
  c.on('data', (chunk) => {
    
    // 2. TRY TO WRITE IT BACK TO THE CLIENT
    // c.write() returns false if the writable side is overwhelmed
    const canAcceptMoreData = c.write(chunk);

    if (!canAcceptMoreData) {
      // 3. OVERWHELMED: Manually pause incoming data from the client
      console.log('Writable is overwhelmed! Pausing the readable side...');
      c.pause(); 
    }
  });

  // 4. WAIT FOR THE CLIENT TO CATCH UP
  c.on('drain', () => {
    // 5. CLEARED: The client downloaded the backlog, resume receiving data
    console.log('Writable cleared! Resuming the readable side...');
    c.resume();
  });
});

server.listen(8080);