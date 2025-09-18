import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landingpage',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './landingpage.html',
  styleUrls: ['./landingpage.css']
})
export class Landingpage {
  
  images = [
    'assets/images/images.jpeg',
    'assets/images/images2.jpg',
    // Add more image paths easily later
  ];

  currentIndex = 0;
  currentImage = this.images[this.currentIndex];

  constructor() {
    this.startImageSlider();
  }

  startImageSlider(): void {
    setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.currentImage = this.images[this.currentIndex];
    }, 3000);  // Change every 3 seconds
  }
}
