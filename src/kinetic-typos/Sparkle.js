export class Sparkle {
  constructor(text, options = {}) {
    this.text = text;
    this.fontSize = options.fontSize || 24;
    this.colorTop = options.colorTop || "#ffffff";
    this.colorBottom = options.colorBottom || "#fcba28";
    this.colorSparkle = options.colorSparkle || "#fcba28";
    this.fontWeight = options.fontWeight || 800;
    this.fontFamily = options.fontFamily || "Arial";

    const styleId = "sparkle-style";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        .sparkle-container { position: relative; display: inline-block; }
        .sparkle { position: absolute; width: 20px; height: 20px; clip-path: polygon(64.86% 8.93%,68.92% 48.21%,100% 53.57%,68.92% 58.93%,64.86% 100%,59.46% 58.93%,31.08% 53.57%,59.46% 48.21%); opacity:0; pointer-events:none; }
        @keyframes sparkle-animation { 0% {opacity:0; transform:scale(0.5) rotate(0deg);} 50% {opacity:1; transform:scale(1) rotate(180deg);} 100% {opacity:0; transform:scale(1) rotate(360deg);} }
      `;
      document.head.appendChild(style);
    }
  }

  render() {
    const container = document.createElement("span");
    container.className = "sparkle-container";

    const textSpan = document.createElement("span");
    textSpan.className = "sparkle-text";
    textSpan.textContent = this.text;
    textSpan.style.fontSize = this.fontSize + "px";
    textSpan.style.fontWeight = this.fontWeight;
    textSpan.style.fontFamily = this.fontFamily;
    textSpan.style.background = `-webkit-linear-gradient(${this.colorTop}, ${this.colorBottom})`;
    textSpan.style.webkitBackgroundClip = "text";
    textSpan.style.webkitTextFillColor = "transparent";
    container.appendChild(textSpan);

    for (let i = 0; i < 2; i++) {
      const sparkle = document.createElement("span");
      sparkle.className = "sparkle";
      sparkle.style.backgroundColor = this.colorSparkle;
      container.appendChild(sparkle);
    }

    this.initSparkles(container);
    return container;
  }

  initSparkles(container) {
    const sparkles = container.querySelectorAll(".sparkle");
    const textEl = container.querySelector(".sparkle-text");

    const randomPos = () => ({
      top: Math.random() * textEl.offsetHeight,
      left: Math.random() * textEl.offsetWidth,
    });

    const position = (el) => {
      const { top, left } = randomPos();
      el.style.top = `${top}px`;
      el.style.left = `${left}px`;
      el.style.animationDuration = (Math.random() * 1.5 + 1).toFixed(2) + "s";
      el.style.animationName = "sparkle-animation";
      el.style.opacity = "1";
    };

    sparkles.forEach(el => {
      el.addEventListener("animationend", () => {
        el.style.opacity = "0";
        el.style.animationName = "none";
        el.offsetHeight; // force reflow
        el.style.animationName = "sparkle-animation";
        position(el);
      });
      position(el);
    });
  }
}

export default Sparkle;