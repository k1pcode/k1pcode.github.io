const root = document.documentElement;
const themeButton = document.querySelector(".theme-button");
const themeName = document.querySelector("#theme-name");
const terminal = document.querySelector("#terminal-output");
const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");
const themes = ["moss", "ember", "ocean", "paper"];
const themeLabels = {
  moss: "MOSS",
  ember: "EMBER",
  ocean: "OCEAN",
  paper: "PAPER",
};

const savedTheme = window.localStorage.getItem("portfolio-theme");
root.dataset.theme = themes.includes(savedTheme) ? savedTheme : "moss";
themeName.textContent = themeLabels[root.dataset.theme];
document.querySelector("#year").textContent = new Date().getFullYear();

function setTheme(theme) {
  const index = themes.indexOf(root.dataset.theme);
  const nextTheme = theme || themes[(index + 1) % themes.length];
  root.dataset.theme = nextTheme;
  themeName.textContent = themeLabels[nextTheme];
  window.localStorage.setItem("portfolio-theme", nextTheme);
}

themeButton.addEventListener("click", () => setTheme());

function appendTerminalLine(text, className = "terminal-result") {
  const line = document.createElement("p");
  line.className = className;
  line.textContent = text;
  terminal.append(line);
  terminal.scrollTop = terminal.scrollHeight;

  while (terminal.children.length > 30) {
    terminal.firstElementChild.remove();
  }
}

function runCommand(rawCommand) {
  const command = rawCommand.trim().toLowerCase();
  if (!command) return;

  appendTerminalLine(`❯ ${rawCommand}`, "terminal-line");

  switch (command) {
    case "help":
      appendTerminalLine("Commands: about · projects · stack · theme · clear · whoami");
      break;
    case "about":
    case "whoami":
      appendTerminalLine("kipkosken — full-stack developer based in Nairobi, Kenya.");
      if (command === "about") document.querySelector("#about").scrollIntoView({ behavior: "smooth" });
      break;
    case "projects":
    case "open project":
      appendTerminalLine("Opening the music genre classifier & smart assistant project…");
      document.querySelector("#projects").scrollIntoView({ behavior: "smooth" });
      break;
    case "stack":
      appendTerminalLine("Exploring frontend, backend, AI, and accessibility.");
      document.querySelector("#stack").scrollIntoView({ behavior: "smooth" });
      break;
    case "theme":
      setTheme();
      appendTerminalLine(`Color scheme changed to ${themeLabels[root.dataset.theme].toLowerCase()}.`);
      break;
    case "clear":
      terminal.replaceChildren();
      return;
    default:
      appendTerminalLine(`Command not found: ${rawCommand}. Type "help" to see available commands.`);
  }
}

terminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  runCommand(terminalInput.value);
  terminalInput.value = "";
});

document.addEventListener("keydown", (event) => {
  if ((event.altKey || (event.metaKey && event.shiftKey)) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    terminalInput.focus();
  }
});

const railItems = document.querySelectorAll(".rail-item");
const observedSections = ["about", "projects", "stack"].map((id) => document.getElementById(id));
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      railItems.forEach((item) => {
        item.classList.toggle("is-current", item.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-30% 0px -60%", threshold: 0 },
);
observedSections.forEach((section) => sectionObserver.observe(section));
