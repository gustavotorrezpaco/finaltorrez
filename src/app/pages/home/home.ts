import { Component, OnInit } from '@angular/core';
import { Firebase } from '../../services/firebase';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  experimentos: any[] = [];

  constructor(private firebaseService: Firebase) {}

  ngOnInit(): void {
    this.firebaseService.getData().subscribe((data) => {
      if (Array.isArray(data)) {
        this.experimentos = data;
      }
      else if (typeof data === 'object' && data !== null) {
        this.experimentos = Object.values(data);
      }
    });
  }
}
