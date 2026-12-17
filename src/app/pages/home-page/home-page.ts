import { ChangeDetectionStrategy, Component, OnInit, afterNextRender, afterRender, effect} from '@angular/core';


const log = (...messages: string[]) => {
  console.log(
    `${messages[0]} %c${messages.slice(1).join(', ')}`,
    'color: #bada55'
  );
};

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage implements OnInit {

  constructor() {
    log("Home Page constructor initialized")
  }

  basicEffect = effect((onCleanup) => {
    log('Home Page', 'basicEffect');
    onCleanup(() => {
      log('Home Page', 'basicEffect cleanup');
    });
  });
  
  ngOnInit(): void {
    log('Home Page', 'ngOnInit')
  }

  ngOnChanges(): void {
    log('Home Page', 'ngOnChanges')
  }

  ngDoCheck(): void {
    log('Home Page', 'ngDoCheck')
  }
  
  ngAfterContentInit(): void {
    log('Home Page', 'ngAfterContentInit')
  }

  ngAfterContentChecked(): void {
    log('Home Page', 'ngAfterContentChecked')
  }

  ngAfterViewInit(): void {
    log('Home Page', 'ngAfterViewInit')
  }

  ngAfterViewChecked(): void {
    log('Home Page', 'ngAfterViewChecked')
  }
  
  ngOnDestroy(): void {
    log('Home Page', 'ngOnDestroy')
  }

  afterNextRenderEffect = afterNextRender(() => {
    log('Home Page', 'afterNextRender');
  });

  afterRenderEffect = afterRender(() => {
    log('Home Page', 'afterRender');
  });

}
