import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { noise } from '@chriscourses/perlin-noise'

@Component({
  selector: 'topo-map',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './topo.component.html',
  styleUrl: './topo.component.scss'
})

export class TopoComponent implements OnInit {
  MAX_FPS = 0; // 0 = uncapped
  fps = 0;
  showFPS = false;
  frameValues: any[] = [];

  inputValues: any[] = [];

  canvas!: HTMLCanvasElement;
  ctx!: CanvasRenderingContext2D;

  thresholdIncrement = 5;
  thickLineThresholdMultiple = 3;
  currentThreshold = 0;
  res = 8;
  cols = 0;
  rows = 0;
  zOffset = 0;
  baseZOffset = 0.0001;
  zBoostValues: any[] = [];

  noiseMin = 100;
  noiseMax = 0;

  isPaused = false;

  mousePos = { x: -99, y: -99 };
  mouseDown = true;

  ngOnInit() {
    this.setupCanvas();  
    this.animate();

    //click listener
    // this.canvas.addEventListener('mousedown', () => {
    //   this.mouseDown = true;

    //   //disable text selection for page
    //   document.body.style.userSelect = 'none';
    // });

    // //mouse up listener
    // window.addEventListener('mouseup', () => {
    //   this.mouseDown = false;
    //   document.body.style.userSelect = 'auto';
    // });
  }

  setupCanvas() {
    const canvas = document.getElementById('res-canvas') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d', { alpha: false });
    
    if (!ctx) {
      return;
    } else {
      this.canvas = canvas;
      this.ctx = ctx;
    }
    this.canvasSize();
    window.addEventListener('resize', () => {
      this.canvasSize();
    });

    this.canvas.addEventListener('mousemove', (e) => {
      this.mousePos = { x: e.offsetX, y: e.offsetY };
    });
  }

  canvasSize() {
    const rect = this.canvas.parentElement?.getBoundingClientRect() || this.canvas.getBoundingClientRect();
    this.canvas.width = rect.width * devicePixelRatio;
    //add 2 pixels to the height for border on small screens not being calculated correctly, overflow will still be hidden
    this.canvas.height = (rect.height * devicePixelRatio) + 2; 
    this.ctx.scale(devicePixelRatio, devicePixelRatio);
    this.canvas.style.width = rect.width + 'px';
    this.canvas.style.height = (rect.height + 2) + 'px';
    this.cols = Math.floor(this.canvas.width / this.res) + 1;
    this.rows = Math.floor(this.canvas.height / this.res) + 1;

    //initialize zBoostValues
    for (let y = 0; y < this.rows; y++) {
      this.zBoostValues[y] = [];
      for (let x = 0; x <= this.cols; x++) {
        this.zBoostValues[y][x] = 0;
      }
    }
  }

  animate() {
    const startTime = performance.now();
    setTimeout(() => {
      const endTime = performance.now();
      const frameDuration = endTime - startTime;
      this.frameValues.push(Math.round(1000 / frameDuration));
      if (this.frameValues.length > 60) {
        this.fps = Math.round(this.frameValues.reduce((a, b) => a + b) / this.frameValues.length);
        this.frameValues = [];
      }
      if (!this.isPaused) {
        requestAnimationFrame(() => this.animate());
      }
    }, 1000 / this.MAX_FPS);
    if (this.mouseDown) {
      this.mouseOffset();
    }
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (!this.isPaused) this.zOffset += this.baseZOffset;

    //set canvas background color
    this.ctx.fillStyle = '#0f172a';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.generateNoise();
    
    const roundedNoiseMin = Math.floor(this.noiseMin / this.thresholdIncrement) * this.thresholdIncrement;
    const roundedNoiseMax = Math.ceil(this.noiseMax / this.thresholdIncrement) * this.thresholdIncrement;
    for (let threshold = roundedNoiseMin; threshold < roundedNoiseMax; threshold += this.thresholdIncrement) {
      this.currentThreshold = threshold;
      this.renderAtThreshold();
    }
    this.noiseMin = 100;
    this.noiseMax = 0;
  }

  mouseOffset() {
    //find the input value at the mouse location
    let x = Math.floor(this.mousePos.x / this.res);
    let y = Math.floor(this.mousePos.y / this.res);
    if (this.inputValues[y] === undefined || this.inputValues[y][x] === undefined) return;
    const incrementValue = 0.0025; // The value to increment by
    const radius = 5; // Control the size of the circle
    for (let i = -radius; i <= radius; i++) {
      for (let j = -radius; j <= radius; j++) {
        // Calculate the distance from the center (x, y) to the current cell
        const distanceSquared = i * i + j * j;
        const radiusSquared = radius * radius;
    
        // Check if the current cell is within the circle and not undefined
        if (distanceSquared <= radiusSquared && this.zBoostValues[y + i]?.[x + j] !== undefined) {
          //set value, larger increment closer to the center of the circle
          this.zBoostValues[y + i][x + j] += incrementValue * (1 - distanceSquared / radiusSquared);
        }
      }
    }
  }

  generateNoise() {
    for (let y = 0; y < this.rows; y++) {
      this.inputValues[y] = [];
      for (let x = 0; x <= this.cols; x++) {
        this.inputValues[y][x] = noise(x * 0.02, y * 0.02, this.zOffset + this.zBoostValues[y]?.[x]) * 100;
        if (this.inputValues[y][x] < this.noiseMin) this.noiseMin = this.inputValues[y][x];
        if (this.inputValues[y][x] > this.noiseMax) this.noiseMax = this.inputValues[y][x];
        if (this.zBoostValues[y] !== undefined) {
          this.zBoostValues[y][x] *= 0.99;
        }
      }
    }
    //console.log(this.inputValues);
  }

  renderAtThreshold() {
    this.ctx.beginPath();
    this.ctx.strokeStyle = 'white';
    this.ctx.lineWidth = this.currentThreshold % (this.thresholdIncrement * this.thickLineThresholdMultiple) === 0 ? 2 : 1;

    for (let y = 0; y < this.inputValues.length - 1; y++) {
			for (let x = 0; x < this.inputValues[y].length - 1; x++) {
        //check if every value in the square is above or below the threshold (+100 fps)
        if (this.inputValues[y][x] > this.currentThreshold && this.inputValues[y][x + 1] > this.currentThreshold && this.inputValues[y + 1][x + 1] > this.currentThreshold && this.inputValues[y + 1][x] > this.currentThreshold) continue;
        if (this.inputValues[y][x] < this.currentThreshold && this.inputValues[y][x + 1] < this.currentThreshold && this.inputValues[y + 1][x + 1] < this.currentThreshold && this.inputValues[y + 1][x] < this.currentThreshold) continue;

        let gridValue = this.binaryToType(
          this.inputValues[y][x] > this.currentThreshold ? 1 : 0,
          this.inputValues[y][x + 1] > this.currentThreshold ? 1 : 0,
          this.inputValues[y + 1][x + 1] > this.currentThreshold ? 1 : 0,
          this.inputValues[y + 1][x] > this.currentThreshold ? 1 : 0
        );

        this.placeLines(gridValue, x, y);
			}
		}
    this.ctx.stroke();
	}

  placeLines(gridValue: number, x: number, y: number) {
    let nw = this.inputValues[y][x];
    let ne = this.inputValues[y][x + 1];
    let se = this.inputValues[y + 1][x + 1];
    let sw = this.inputValues[y + 1][x];
    let a, b, c, d;

    switch (gridValue) {
      case 1:
      case 14:
        c = [
          x * this.res + this.res * this.linInterpolate(sw, se),
          y * this.res + this.res
        ];
        d = [x * this.res, y * this.res + this.res * this.linInterpolate(nw, sw)];
        this.line(d, c);
        break;
      case 2:
      case 13:
        b = [
          x * this.res + this.res,
          y * this.res + this.res * this.linInterpolate(ne, se)
        ];
        c = [
          x * this.res + this.res * this.linInterpolate(sw, se),
          y * this.res + this.res
        ];
        this.line(b, c);
        break;
      case 3:
      case 12:
        b = [
          x * this.res + this.res,
          y * this.res + this.res * this.linInterpolate(ne, se)
        ];
        d = [x * this.res, y * this.res + this.res * this.linInterpolate(nw, sw)];
        this.line(d, b);
        break;
      case 11:
      case 4:
        a = [x * this.res + this.res * this.linInterpolate(nw, ne), y * this.res];
        b = [
          x * this.res + this.res,
          y * this.res + this.res * this.linInterpolate(ne, se)
        ];
        this.line(a, b);
        break;
      case 5:
        a = [x * this.res + this.res * this.linInterpolate(nw, ne), y * this.res];
        b = [
          x * this.res + this.res,
          y * this.res + this.res * this.linInterpolate(ne, se)
        ];
        c = [
          x * this.res + this.res * this.linInterpolate(sw, se),
          y * this.res + this.res
        ];
        d = [x * this.res, y * this.res + this.res * this.linInterpolate(nw, sw)];
        this.line(d, a);
        this.line(c, b);
        break;
      case 6:
      case 9:
        a = [x * this.res + this.res * this.linInterpolate(nw, ne), y * this.res];
        c = [
          x * this.res + this.res * this.linInterpolate(sw, se),
          y * this.res + this.res
        ];
        this.line(c, a);
        break;
      case 7:
      case 8:
        a = [x * this.res + this.res * this.linInterpolate(nw, ne), y * this.res];
        d = [x * this.res, y * this.res + this.res * this.linInterpolate(nw, sw)];
        this.line(d, a);
        break;
      case 10:
        a = [x * this.res + this.res * this.linInterpolate(nw, ne), y * this.res];
        b = [
          x * this.res + this.res,
          y * this.res + this.res * this.linInterpolate(ne, se)
        ];
        c = [
          x * this.res + this.res * this.linInterpolate(sw, se),
          y * this.res + this.res
        ];
        d = [x * this.res, y * this.res + this.res * this.linInterpolate(nw, sw)];
        this.line(a, b);
        this.line(c, d);
        break;
      default:
        break;
    }
  }

  line(from: number[], to: number[]) {
		this.ctx.moveTo(from[0], from[1]);
		this.ctx.lineTo(to[0], to[1]);
	}

  linInterpolate(x0: number, x1: number, y0 = 0, y1 = 1) {
    if (x0 === x1) {
      return 0;
    }
  
    return y0 + ((y1 - y0) * (this.currentThreshold - x0)) / (x1 - x0);
  }

  binaryToType(nw: any, ne: any, se: any, sw: any) {
    let a = [nw, ne, se, sw];
    return a.reduce((res: number, x: number) => (res << 1) | x);
  }

  togglePause() {
    this.isPaused = !this.isPaused;

    if (!this.isPaused) {
      this.animate();
    }
  }
}
