const container = document.getElementById("participants");

const users = [
  { name: "Abhishek Garg" },
  { name: "Almas Chamadiya" },
  { name: "Ankit Rajput" },
  { name: "Aviral Jain" },
  { name: "Ayush Gupta"  },
  { name: "Deepanshu Garg" },
  { name: "Pinky Thawani" },
  { name: "Pranav Khare" },
  { name: "Rakshit Dalal"},
  { name: "Shivani Vishwakarma"},
  { name: "Shruti Prajapati"},
  { name: "Vikas Vanve" }
];

for (let i = 0; i < users.length; i++) {
  const user = users[i];

  const div = document.createElement("div");
  div.className = "user";

  const name = document.createElement("div");
  name.className = "name";
  name.innerText = user.name;

  div.appendChild(name);

  container.appendChild(div);
}