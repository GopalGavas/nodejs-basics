import ChatRoom from "./chatRoom.js";

const chat = new ChatRoom();

chat.on("join", (user) => {
  console.log(`${user} has joined the chat.`);
});

chat.on("message", (user, message) => {
  console.log(`${user}: ${message}`);
});

chat.on("leave", (user) => {
  console.log(`${user} has left the chat.`);
});

chat.join("Gopal");
chat.join("Alice");

chat.sendMessage("Gopal", "hey Alice! how you doing?");
chat.sendMessage("Alice", "hello Gopal, I am good wbu?");

chat.leave("Gopal");
chat.sendMessage("Gopal", "This message wont be sent");
chat.leave("Alice");
