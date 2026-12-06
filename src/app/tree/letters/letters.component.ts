import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';
import { Person } from 'src/app/models/person.model';
import { LetterService } from './letter.service';

@Component({
    selector: 'app-letters',
    templateUrl: './letters.component.html',
    styleUrls: ['./letters.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class LettersComponent {
  list: Person[];
  constructor(
    private http: HttpClient,
    public sanitizer: DomSanitizer,
    private letterService: LetterService
  ){
    this.http.get<Person[]>('api/letters')
    .subscribe((data: Person[]) => {
      this.list = data;
      this.letterService.uploadList(data);
    })
  }

}
