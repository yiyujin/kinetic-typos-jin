export class Wave {
  constructor(text, options = {}) {
    this.text = text;
    this.fontSize = options.fontSize || 24;
    this.fontWeight = options.fontWeight || 800;
    this.fontFamily = options.fontFamily || "Arial";
    this.color = options.color || "#AF50FF";
    this.speed = options.speed || 0.005;
    this.stagger = options.stagger || 0.5;
    this.amplitude = options.amplitude || 0.17;
  }

  render() {
    const wrapper = document.createElement("span");
    wrapper.style.whiteSpace = "pre";

    for (let i = 0; i < this.text.length; i++) {
      const span = document.createElement("span");
      span.textContent = this.text[i];
      span.style.display = "inline-block";
      span.style.fontWeight = this.fontWeight;
      span.style.fontFamily = this.fontFamily;
      span.style.fontSize = this.fontSize + "px";
      span.style.color = this.color;
      this.bounce(span, i);
      wrapper.appendChild(span);
    }

    return wrapper;
  }

  bounce(el, index = 0) {
    let start = 0;
    const amplitude = this.fontSize * this.amplitude;
    const speed = this.speed;
    const phaseShift = index * this.stagger;

    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const y = Math.sin(elapsed * speed + phaseShift) * amplitude;
      el.style.transform = `translateY(${y}px)`;
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }
}

export default Wave;