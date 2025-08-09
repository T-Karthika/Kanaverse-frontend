class Sakura {
  constructor(options = {}) {
    this.numPetals = options.numPetals || 30;
    this.baseSize = options.petalSize || 15;
    this.baseColor = options.petalColor || '#FFC0CB';
    this.baseSpeed = options.speed || 1;
    this.petals = [];

    this.container = document.getElementById('sakura-container');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'sakura-container';
      document.body.appendChild(this.container);
    }

    this.container.style.position = 'fixed';
    this.container.style.top = '0';
    this.container.style.left = '0';
    this.container.style.width = '100vw';
    this.container.style.height = '100vh';
    this.container.style.overflow = 'hidden';
    this.container.style.zIndex = '0';
    this.container.style.pointerEvents = 'none';
   this.container.style.backgroundColor = '#fdf2f8';



    this.init();
    window.addEventListener('resize', this.handleResize);
  }

  handleResize = () => {
    this.windowWidth = window.innerWidth;
    this.windowHeight = window.innerHeight;
  };

  random(min, max) {
    return Math.random() * (max - min) + min;
  }

  createPetal() {
    const petal = document.createElement('div');
    const size = this.random(this.baseSize * 0.7, this.baseSize * 1.3);
    const opacity = this.random(0.5, 0.9);

    petal.className = 'sakura-petal';
    petal.style.position = 'absolute';
    petal.style.top = '-20px';
    petal.style.left = this.random(0, window.innerWidth) + 'px';
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.background = this.baseColor;
    petal.style.borderRadius = '50%';
    petal.style.opacity = opacity;
    petal.style.pointerEvents = 'none';
    petal.style.boxShadow = `0 0 8px rgba(255, 182, 193, ${opacity})`;

    this.container.appendChild(petal);

    return {
      petal,
      speed: this.random(this.baseSpeed * 0.5, this.baseSpeed * 1.5),
      sway: this.random(-0.5, 0.5),
      rotateOffset: this.random(0, 360),
    };
  }

  animatePetal(petalObj) {
    let top = -20;
    let left = parseFloat(petalObj.petal.style.left);
    const { petal, speed, sway, rotateOffset } = petalObj;

    const fall = () => {
      top += speed;
      left += sway;
      petal.style.top = `${top}px`;
      petal.style.left = `${left}px`;
      petal.style.transform = `rotate(${rotateOffset + top}deg)`;

      if (top < window.innerHeight) {
        petalObj.animFrame = requestAnimationFrame(fall);
      } else {
        petal.remove();
        const newPetal = this.createPetal();
        this.animatePetal(newPetal);
      }
    };

    fall();
  }

  init() {
    for (let i = 0; i < this.numPetals; i++) {
      const petalObj = this.createPetal();
      this.petals.push(petalObj);
      this.animatePetal(petalObj);
    }
  }

  destroy() {
    this.petals.forEach(petalObj => {
      cancelAnimationFrame(petalObj.animFrame);
      petalObj.petal.remove();
    });
    this.petals = [];
    if (this.container) this.container.remove();
    window.removeEventListener('resize', this.handleResize);
  }
}

window.addEventListener('load', () => {
  const sakura = new Sakura({
    numPetals: 50,
    petalSize: 14,
    petalColor: '#FFB7C5',
    speed: 0.8,
  });

  // Optional: to clean up later if needed
  // setTimeout(() => sakura.destroy(), 30000); // Destroy after 30 seconds
});
