import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'mg-tab-bar',
  templateUrl: './tab-bar.component.html',
  styleUrls: ['./tab-bar.component.css']
})
export class TabBarComponent implements OnInit {
  ETab = ETab;
  activeTab = 'trip/new';

  constructor(
    private router: Router
  ) { }

  ngOnInit() {
    this.router.events
      .subscribe(event => this.handleRouteNavigation(event));
  }

  select(tab, navigate: boolean = true) {
    this.activeTab = tab;

    if (navigate) {
      this.router.navigate([tab]);
    }
  }

  handleRouteNavigation(event) {
    if (event instanceof NavigationEnd) {
      this.select(event.urlAfterRedirects, false);
    }
  }

}

enum ETab {
  TripNew,
  TripHistory
}
