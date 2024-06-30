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
  heightMap: any[] = [];
  res = 20;
  cols = 0;
  rows = 0;

  ngOnInit() {
    const canvas = document.getElementById('res-canvas') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('2d context not supported');
      return;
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
    
    this.cols = Math.floor(canvas.width / this.res);
    this.rows = Math.floor(canvas.height / this.res);

    console.log('cols', this.cols, 'rows', this.rows);
    
    this.draw(canvas, ctx);
  }

  draw(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
    //add new value to heightMap for each row and col
    for (let i = 0; i < this.cols; i++) {
      this.heightMap[i] = [];
      for (let j = 0; j < this.rows; j++) {
        //this.heightMap[i][j] = Math.random() * 100;
        this.heightMap[i][j] = (noise(i * 0.1, j * 0.1) * 10);

        let rounded = Math.ceil(this.heightMap[i][j]);
        let roundingError = rounded - this.heightMap[i][j];

        if (roundingError <  0.3) {
          //draw black square
          ctx.fillStyle = 'black';
          ctx.fillRect(i * this.res, j * this.res, this.res, this.res);

        } else {
          //draw white square
          ctx.fillStyle = 'white';
          ctx.fillRect(i * this.res, j * this.res, this.res, this.res);
        }


        // //draw the value on the canvas at the correct position
        // ctx.fillStyle = `rgb(${this.heightMap[i][j] * 10 } ${this.heightMap[i][j] * 10 } ${this.heightMap[i][j] * 10 })`;
        // ctx.fillRect(i * this.res, j * this.res, this.res, this.res);

        //draw the number on the canvas at the correct position
        ctx.fillStyle = 'red';
        ctx.font = '10px Arial';
        ctx.fillText(this.heightMap[i][j].toFixed(2), i * this.res, j * this.res + 10);
      }
    }
    console.log('heightMap', this.heightMap);
  }

}
