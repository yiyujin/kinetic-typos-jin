export class Random {
  constructor(text, options = {}) {
    this.text = text || "";
    this.fontSize = options.fontSize || 18;
    this.fontFamily = options.fontFamily || '"Courier New", Courier, monospace';
    this.color = options.color || "#ffffff";
    this.delay = options.delay ?? 4000;
    this.speed = options.speed || 60;
    this.fontWeight = options.fontWeight || 800;
    
    this.randomType = options.randomType || "letters";
    this._letters     = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    this._numbers     = "0123456789";
    this._expressions = "!?@#$%^&*()-_=+[]{}|;:,.<>/~`";

    this._el = null;
    this._intervalRef = null;
    this._loopRef = null;
    this._iterations = 0;
  }

   _randomChar() {
    let pool = "";
    if (this.randomType === "letters")     pool = this._letters;
    if (this.randomType === "numbers")     pool = this._numbers;
    if (this.randomType === "expressions") pool = this._expressions;
    if (this.randomType === "all")         pool = this._letters + this._numbers + this._expressions;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  _animate() {
    if (this._intervalRef) return;

    const amt = this.text.length * 0.04;
    this._iterations = 0;

    this._intervalRef = setInterval(() => {
      const scrambled = this.text
        .split("")
        .map((char, i) => {
          if (i < this._iterations) return this.text[i];
          return this._randomChar();
        })
        .join("");

      if (this._el) this._el.textContent = scrambled;
      this._iterations += amt;

      if (this._iterations > this.text.length) {
        clearInterval(this._intervalRef);
        this._intervalRef = null;
        if (this._el) this._el.textContent = this.text;
      }
    }, this.speed);
  }

  render() {
    const el = document.createElement("span");
    el.textContent = this.text;
    el.style.fontSize = this.fontSize + "px";
    el.style.fontWeight = 800;
    el.style.fontFamily = this.fontFamily;
    el.style.color = this.color;

    this._el = el;

    // auto-loop
    this._animate();
    this._loopRef = setInterval(() => this._animate(), this.delay);

    return el;
  }

  destroy() {
    clearInterval(this._intervalRef);
    clearInterval(this._loopRef);
    this._intervalRef = null;
    this._loopRef = null;
  }
}

export default Random;