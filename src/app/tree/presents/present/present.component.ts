import { HttpClient } from '@angular/common/http';
import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Person } from 'src/app/models/person.model';

@Component({
    selector: 'app-present',
    templateUrl: './present.component.html',
    styleUrls: ['./present.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PresentComponent {
  letter: Person;
  id: string = '';
  giftClass: string = 'gift'

  constructor(
    private http: HttpClient,
    private activeRoute: ActivatedRoute,
    public sanitizer: DomSanitizer
  ){
    activeRoute.params.subscribe(value =>{
      this.id = value['id'];
    })
    this.getData();
  }
  getData(){
    this.http.get<Person>('api/letters/'+this.id)
    .subscribe((data: Person) => {
      console.log(data);      
      return this.letter = data
    })
  }

  sendData(){
    this.http.put<Person>('api/letters/'+this.id, this.letter).subscribe((data: Person) => {
      console.log(data)
    })
  }

  addPresent(item: any){
    item.timesPicked = !item.timesPicked? item.timesPicked = 1 : item.timesPicked + 1
    this.sendData()
  }

  removePresent(item: any){
    item.timesPicked = !item.timesPicked? item.timesPicked = 0 : item.timesPicked - 1
    this.sendData()
  }
}
