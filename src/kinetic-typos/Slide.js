export class Slide {
  constructor(text1, text2, options = {}) {
    this.text1 = text1 || "";
    this.text2 = text2 || "";
    this.fontSize = options.fontSize || 24;
    this.speed = options.speed || 80;
    this.colorSlideDown = options.colorSlideDown || "#ffffff";
    this.colorSlideUp = options.colorSlideUp || "#AF50FF";
    this.fontWeight = options.fontWeight || 800;
    this.fontFamily = options.fontFamily || "Arial";
    this.stagger = options.stagger || 30;
  }

  render() {
    const container = document.createElement("span");
    container.style.lineHeight = "1.2";
    container.style.fontWeight = this.fontWeight;
    container.style.fontFamily = this.fontFamily;
    container.style.fontSize = this.fontSize + "px"; 

    const slotHeight = Math.round(this.fontSize * 1.2);
    const maxLen = Math.max(this.text1.length, this.text2.length);
    const chars1 = this.text1.padEnd(maxLen, " ").split("");
    const chars2 = this.text2.padEnd(maxLen, " ").split("");
    const transDuration = Math.max(0.15, 0.4 * (14 / this.fontSize));

    const wrapper = document.createElement("span");
    wrapper.style.display = "inline-block";
    wrapper.style.verticalAlign = "top";
    container.appendChild(wrapper);

    const innerRefs = chars1.map((ch1, i) => {
      const ch2 = chars2[i];

      const charWrap = document.createElement("span");
      charWrap.style.overflow = "hidden";
      charWrap.style.display = "inline-block";
      charWrap.style.verticalAlign = "top";
      charWrap.style.height = slotHeight + "px";

      const inner = document.createElement("span");
      inner.style.display = "flex";
      inner.style.flexDirection = "column";
      inner.style.transform = "translateY(0)";
      inner.style.transition = `transform ${transDuration}s ease`;
      inner.style.willChange = "transform";
      inner.style.fontFamily = this.fontFamily;
      inner.style.fontSize = this.fontSize + "px";

      const top = document.createElement("span");
      top.style.color = this.colorSlideDown;
      top.style.fontWeight = this.fontWeight;
      top.innerHTML = ch1 === " " ? "&nbsp;" : ch1;

      const bottom = document.createElement("span");
      bottom.style.color = this.colorSlideUp;
      bottom.style.fontWeight = this.fontWeight;
      bottom.innerHTML = ch2 === " " ? "&nbsp;" : ch2;

      inner.appendChild(top);
      inner.appendChild(bottom);
      charWrap.appendChild(inner);
      wrapper.appendChild(charWrap);

      return inner;
    });

    let showingBottom = false;

    const tick = () => {
      innerRefs.forEach((inner, i) => {
        setTimeout(() => {
          inner.style.transform = showingBottom ? "translateY(0)" : "translateY(-52%)";
        }, i * this.stagger);
      });
      showingBottom = !showingBottom;
    };

    const waitForDOM = () => {
      if (wrapper.isConnected) {
        tick();
        setInterval(tick, maxLen * this.speed);
      } else {
        requestAnimationFrame(waitForDOM);
      }
    };
    requestAnimationFrame(waitForDOM);

    return container;
  }
}

export default Slide;