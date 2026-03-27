/*Star*/

const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let stars = [];
let numStars = window.innerWidth < 600 ? 150 : 300;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createStars() {
    stars = [];
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            speed: Math.random() * 0.7 + 0.2
        });
    }
}
createStars();

function animate() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";

    for (let star of stars) {
        star.y += star.speed;

        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
    }

    requestAnimationFrame(animate);
}

animate();


/*typing*/
const roles = ["Student", "Web Developer", "Designer"];
const typedText = document.getElementById("typed-text");
let i = 0, j = 0, currentRole="", isDeleting=false, speed=150;

function type(){
  if(!isDeleting){
    currentRole = roles[i];
    typedText.textContent = currentRole.substring(0,j+1);
    j++;
    if(j===currentRole.length){
      isDeleting=true;
      setTimeout(type,1000);
      return;
    }
  }else{
    typedText.textContent = currentRole.substring(0,j-1);
    j--;
    if(j===0){
      isDeleting=false;
      i=(i+1)%roles.length;
    }
  }
  setTimeout(type,speed);
}
type();
/*siteai*/
const chatbot = document.getElementById("chatbot");
const messages = document.getElementById("chatMessages");

document.getElementById("chatbot-btn").onclick = toggleChat;

function toggleChat() {
  chatbot.style.display = chatbot.style.display === "flex" ? "none" : "flex";
}

function sendMsg() {
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (!text) return;

  addMsg(text, "user");
  input.value = "";

  setTimeout(() => reply(text), 600);
}

function addMsg(text, type) {
  const div = document.createElement("div");
  div.className = "msg " + type;
  div.innerText = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function reply(text) {
  text = text.toLowerCase();
  let response = "I can help you navigate the site 🙂";

  if (text.includes("name")) response = "My name is Harshil.";
  else if (text.includes("skills")) response = "I work with HTML, CSS, JavaScript.";
  else if (text.includes("projects")) response = "You can find projects in the Projects section.";
  else if (text.includes("contact")) response = "Check the Contact section to reach me.";
  else if (text.includes("help")) response = "Ask me about skills, projects or contact info.";

  addMsg(response, "bot");
}

var tl= gsap.timeline()

tl.from("nav",{
    y:-30,
    opacity:0,
    duration:2,
    delay:0.5
})
tl.from("nav ul li",{
    y:-30,
    opacity:0,
    duration:2,
    stagger:1
})

/*time*/
function updateTime() {
  const now = new Date();
  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();

  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  document.getElementById("time").innerText = `${h}:${m}:${s}`;
}
