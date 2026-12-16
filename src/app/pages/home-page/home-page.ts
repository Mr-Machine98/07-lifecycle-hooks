import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {

  constructor() {
    console.log("Home Page constructor initialized")
  }
  
  ngOnInit(): void {
    console.log("Home Page ngOnInit")
  }

  ngOnChanges(): void {
    console.log("Home Page ngOnChanges")
  }

  ngDoCheck(): void {
    console.log("Home Page ngDoCheck")
  }
  
  ngAfterContentInit(): void {
    console.log("Home Page ngAfterContentInit")
  }

  ngAfterContentChecked(): void {
    console.log("Home Page ngAfterContentChecked")
  }

  ngAfterViewInit(): void {
    console.log("Home Page ngAfterViewInit")
  }

  ngAfterViewChecked(): void {
    console.log("Home Page ngAfterViewChecked")
  }
  
  ngOnDestroy(): void {
    console.log("Home Page ngOnDestroy")
  }

}
