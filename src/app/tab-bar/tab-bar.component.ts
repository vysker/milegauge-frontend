import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'mg-tab-bar',
  templateUrl: './tab-bar.component.html',
  styleUrls: ['./tab-bar.component.css']
})
export class TabBarComponent implements OnInit {
  ETab = ETab;
  activeTab: ETab = ETab.TripNew;

  constructor(
    private router: Router
  ) { }

  ngOnInit() {
  }

  select(tab: ETab) {
    this.activeTab = tab;

    const route = 'trip/' + ((tab === ETab.TripNew) ? 'new' : 'history');
    this.router.navigate([route]);
  }

}

enum ETab {
  TripNew,
  TripHistory
}
