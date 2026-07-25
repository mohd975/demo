import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { HomeService } from 'src/app/services/home.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {

  constructor(private homeService: HomeService) { }

  ngOnInit(): void {
    console.log("this is the ng onInit");
  }

  ngAfterViewInit(): void {
    console.log("This is after view init");
  }

  ngOnDestroy(): void {
    console.log('This is ng destroy');
  }

  date: Date = new Date();

  data = [
    {
      name: 'Mohammed',
      department: 'ICT'
    }
  ]
}
