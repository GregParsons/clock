const time = document.querySelector("time");
const timer = setInterval(() => {
  if (time) {
    const now = new Date();
    time.innerHTML = now.toLocaleTimeString("en-NZ");
  }
}, 1000);
