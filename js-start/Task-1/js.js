const container = document.getElementById("participants");

const users = [
  { name: "Abhishek Garg", muted: true },
  { name: "Almas Chamadiya", muted: true },
  { name: "Ankit Rajput", muted: true },
  { name: "Aviral Jain", muted: true },
  { name: "Ayush Gupta", muted: true },
  { name: "Deepanshu Garg", muted: true },
  { name: "Pinky Thawani", muted: true },
  { name: "Pranav Khare", muted: true },
  { name: "Rakshit Dalal", muted: true },
  { name: "Shivani Vishwakarma", muted: true },
  { name: "Shruti Prajapati", muted: true },
  { name: "Vikas Vanve", muted: true }
];

users.forEach(user => {
  const div = document.createElement("div");
  div.className = "user";

  const name = document.createElement("div");
  name.className = "name";
  name.innerText = user.name;

  const icons = document.createElement("div");
  icons.className = "icons";

  const mic = document.createElement("span");
  mic.innerText = user.muted ? "🔇" : "🎤";
  mic.className = user.muted ? "muted" : "speaking";

  const more = document.createElement("span");
  more.innerText = "⋮";

  icons.appendChild(mic);
  icons.appendChild(more);

  div.appendChild(name);
  div.appendChild(icons);

  container.appendChild(div);
});