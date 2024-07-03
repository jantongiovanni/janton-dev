import { Component, OnInit } from '@angular/core';
import { noise } from '@chriscourses/perlin-noise'

@Component({
  selector: 'topo-map',
  standalone: true,
  imports: [
  ],
  templateUrl: './topo.component.html',
  styleUrl: './topo.component.scss'
})



export class TopoComponent implements OnInit {
  inputValues: any[] = [];
  gridValues: any[] = [];

  canvas!: HTMLCanvasElement;
  ctx!: CanvasRenderingContext2D;

  inputVal = 50;
  threshold = 30;

  res = 20;
  cols = 0;
  rows = 0;

  zOffset = 0;

  ngOnInit() {
    this.setupCanvas();   
    this.animate();

    console.log('TopoComponent initialized');
    console.log(this.inputValues);
    console.log(this.gridValues);
  }

  setupCanvas() {
    const canvas = document.getElementById('res-canvas') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    } else {
      this.canvas = canvas;
      this.ctx = ctx;
    }
    
    //call all this in an onresize for responsive
    // get current size of the canvas
    let rect = canvas.getBoundingClientRect();
    // increase the actual size of our canvas
    canvas.width = rect.width * devicePixelRatio;
    canvas.height = rect.height * devicePixelRatio;
    // ensure all drawing operations are scaled
    ctx.scale(devicePixelRatio, devicePixelRatio);
    // scale everything down using CSS
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    //--- end reszie
    
    this.cols = Math.floor(canvas.width / this.res) + 1;
    this.rows = Math.floor(canvas.height / this.res) + 1;

  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.zOffset += 0.0005;

    this.threshold = 10;
    this.generateNoise();
    this.generateTypes();
    this.drawLines();

    this.threshold = 20;
    this.generateNoise();
    this.generateTypes();
    this.drawLines();

    this.threshold = 30;
    this.generateNoise();
    this.generateTypes();
    this.drawLines();

    this.threshold = 40;
    this.generateNoise();
    this.generateTypes();
    this.drawLines();

    this.threshold = 50;
    this.generateNoise();
    this.generateTypes();
    this.drawLines();

    this.threshold = 60;
    this.generateTypes();
    this.drawLines();

    this.threshold = 70;
    this.generateNoise();
    this.generateTypes();
    this.drawLines();

    this.threshold = 80;
    this.generateNoise();
    this.generateTypes();
    this.drawLines();

    this.threshold = 90;
    this.generateNoise();
    this.generateTypes();
    this.drawLines();
    requestAnimationFrame(() => this.animate());
  }

  generateNoise() {
    for (let y = 0; y < this.rows; y++) {
      this.inputValues[y] = [];
      for (let x = 0; x <= this.cols; x++) {
        this.inputValues[y][x] = noise(x * 0.05, y * 0.05, this.zOffset) * (this.inputVal * 2);

        //debug
        // this.ctx.fillStyle = `rgb(0, ${(Math.round(this.inputValues[y][x]) - 25) * 5}, ${255 - (Math.round(this.inputValues[y][x] - 25) * 10)})`;
        // this.ctx.font = '8px Arial';
        // this.ctx.fillText(this.inputValues[y][x].toFixed(1), x * this.res, y * this.res);
      }
    }
  }

  generateTypes() {
    for (let y = 0; y < this.inputValues.length - 1; y++) {
      this.gridValues[y] = [];
			for (let x = 0; x < this.inputValues[y].length - 1; x++) {
        this.gridValues[y][x] = this.binaryToType(
					this.inputValues[y][x] > this.threshold ? 1 : 0,
          this.inputValues[y][x + 1] > this.threshold ? 1 : 0,
          this.inputValues[y + 1][x + 1] > this.threshold ? 1 : 0,
          this.inputValues[y + 1][x] > this.threshold ? 1 : 0
				);

        // this.ctx.fillStyle = `red`;
        // this.ctx.font = '8px Arial';
        // this.ctx.fillText(this.gridValues[y][x], x * this.res, y * this.res + 10 );
			}
		}
  }

  drawLines() {
		this.ctx.beginPath();
		this.ctx.lineWidth = 1;
		this.ctx.strokeStyle = '#191D1CBF';
		for (let y = 0; y < this.gridValues.length; y++) {
			for (let x = 0; x < this.gridValues[y].length; x++) {
        let nw = this.inputValues[y][x];
        let ne = this.inputValues[y][x + 1];
        let se = this.inputValues[y + 1][x + 1];
        let sw = this.inputValues[y + 1][x];
        let a = [x * this.res + this.res * this.linInterpolate(nw, ne), y * this.res];
        let b = [
          x * this.res + this.res,
          y * this.res + this.res * this.linInterpolate(ne, se)
        ];
        let c = [
          x * this.res + this.res * this.linInterpolate(sw, se),
          y * this.res + this.res
        ];
        let d = [x * this.res, y * this.res + this.res * this.linInterpolate(nw, sw)];

				switch (this.gridValues[y][x]) {
					case 1:
					case 14:
						this.line(d, c);
						break;
					case 2:
					case 13:
						this.line(b, c);
						break;
					case 3:
					case 12:
						this.line(d, b);
						break;
					case 11:
					case 4:
						this.line(a, b);
						break;
					case 5:
						this.line(d, a);
						this.line(c, b);
						break;
					case 6:
					case 9:
						this.line(c, a);
						break;
					case 7:
					case 8:
						this.line(d, a);
						break;
					case 10:
						this.line(a, b);
						this.line(c, d);
						break;
					default:
						break;
				}
			}
		}
		this.ctx.stroke();
	}

  line(from: number[], to: number[]) {
		this.ctx.moveTo(from[0], from[1]);
		this.ctx.lineTo(to[0], to[1]);
	}

  linInterpolate(x0: number, x1: number, y0 = 0, y1 = 1) {
    if (x0 === x1) {
      return 0;
    }
  
    return y0 + ((y1 - y0) * (this.threshold - x0)) / (x1 - x0);
  }

  binaryToType(nw: any, ne: any, se: any, sw: any) {
    let a = [nw, ne, se, sw];
    return a.reduce((res: number, x: number) => (res << 1) | x);
  }
}
