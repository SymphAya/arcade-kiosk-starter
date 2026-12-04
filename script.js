// Arcade Kiosk
// YOUR CODE goes below. Run it by opening index.html in Chrome, then open the Console (F12).

console.log("Connected!")

const player = {
    name: "Pixel Pat",
    tickets: 120,
    isPlaying: true
};

// console.log(player);
// console.log(player.name);

console.log(document.title);

const pageTitle = document.querySelector("h1");
const statusBadge = document.querySelector(".status");
const topPrize = document.querySelector(".prize");
console.log(topPrize.textContent);

// console.log(document);

const tickets = document.getElementById("tickets");
tickets.textContent = "150";
console.log(tickets);
console.log(typeof tickets);
console.log(tickets.textContent);
console.log(tickets.tagName);

console.dir(tickets);

console.log(document.querySelector("p"))

const coupon = document.getElementById("coupon");

console.log(`=== Kiosk Report ===`);
console.log(`Page: ` + document.title);
console.log(`Player: ` + player.name);
console.log(`Tickets: ` + player.tickets);
console.log(`Status: ` + statusBadge.textContent);
console.log(`Top Prize: ` + topPrize.textContent);
if (coupon === true) {
    console.log(`Coupon: True`)
} else {console.error(`Missing #coupon. Check the HTML.`)}

console.log(pageTitle.textContent);
pageTitle.textContent = "My Arcade";

console.log(typeof tickets.textContent);
console.log(tickets.textContent + 10);
console.log(Number(tickets.textContent) + 10);

statusBadge.textContent = "<strong>VIP</strong>";
statusBadge.innerHTML = "<strong>VIP</strong>";
console.log(statusBadge.textContent);
console.log(statusBadge.innerHTML);

const total = Number(tickets.textContent) + 50;

tickets.textContent = total;

if (total >= 200) {
    statusBadge.textContent = "Prize unlocked!";
} else if (total < 200) {
    statusBadge.textContent = "Keep playing!";
}

topPrize.textContent = "<s>Giant Panda Plush</s> SOLD OUT";
topPrize.innerHTML = "<s>Giant Panda Plush</s> SOLD OUT";

tickets.classList.add("highlight");
console.log(tickets.classList.contains("highlight"));
tickets.classList.remove("highlight");
console.log(tickets.classList.contains("highlight)"));

const theme = "dark";
// if (theme === "light") {
//     document.body.classList.add("light");
// } else {
//     document.body.classList.remove("light");
// }

const header = document.querySelector(".kiosk-header");
const badge = document.createElement("p");
console.log(badge);
// badge.textContent = `Theme: ${theme}`;
badge.classList.add("theme-badge");
header.append(badge);

const prizeList = document.getElementById("prize-list");
const newPrize = document.createElement("li");
newPrize.textContent = "Mystery Box";
prizeList.append(newPrize);

tickets.setAttribute("title", "Tickets you can spend");
console.log(tickets.getAttribute("id"));

const banner = document.getElementById("bonus-banner");
console.log(banner.hasAttribute("hidden"));
banner.removeAttribute("hidden");
console.log(banner.hasAttribute("hidden"));

const themeButton = document.createElement("button");
themeButton.textContent = "Switch Theme";
themeButton.classList.add("theme-button");
header.append(themeButton);
themeButton.setAttribute("disabled", "");
themeButton.setAttribute("title", "Clicking comes next week")

const newPrize2 = document.createElement("li");
newPrize2.textContent = "Pencil Pouch";
prizeList.append(newPrize2);
const highlightPrize = document.createElement("li");
highlightPrize.textContent = "Console";
prizeList.append(highlightPrize);
highlightPrize.classList.add("highlight");

newPrize2.setAttribute("title", "Cost: 150");
highlightPrize.setAttribute("title", "Cost: 500");

function sayHi() {
    console.log("Clicked!");
}
themeButton.removeAttribute("disabled");
themeButton.setAttribute("title", "Switch light and dark.");

badge.textContent = "dark";

function switchTheme() {
    document.body.classList.toggle("light");
    if (document.body.classList.contains("light")) {
    badge.textContent = "light";
    } else {
        badge.textContent = "dark";
    }
}

function glowOn () {
    tickets.classList.add("highlight");
}
function glowOff() {
    tickets.classList.remove("highlight");
}

tickets.addEventListener("mouseover", glowOn);
tickets.addEventListener("mouseout", glowOff);

function hideBanner () {
    banner.setAttribute("hidden", "");
}
banner.addEventListener("dbclick", hideBanner);
themeButton.addEventListener("click", switchTheme);

const playerCard = document.querySelector(".player-card");
const ticketButton = document.createElement("button");
ticketButton.textContent = "+10 tickets";
ticketButton.classList.add("theme-button");
playerCard.append(ticketButton);


function addTickets() {
    tickets.textContent = Number(tickets.textContent) + 10;

    if (Number(tickets.textContent >= 250)) {
        statusBadge.textContent = "Jackpot!";
    }
}
ticketButton.addEventListener("click", addTickets);

// themeButton.addEventListener(click, switchTheme);
// themeButton.addEventListener("click", switchTheme);

// pageTitle.addEventListener("click", sayHi);

// badge.addEventListener("click");

// document.createElement("li");
// tickets.setAttribute("title", "tickets you can spend");
// banner.removeAttribute("hidden");
// document.append.querySelector("kiosk-header");
// document.body.classList.add("light");
// pageTitle.style.backgroundColor = "red";

// pageTitle.style.color = "#00ff88";
// pageTitle.style.backgroundColor = "#000000";

// ticket = document.getElementById("ticket")
// tickettextContent = "5";
// tickets.textContent = "999";
