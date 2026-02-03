import { Component, OnInit ,} from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.css']
})
export class TaskItemComponent implements OnInit {
 ngOnInit(): void {
   this.title = "Module3";
   this.description ="Hello welcome to angular description";
   this.city = "Delhi"
 }
 

 public title! : string;
 public description!: string;
 public city!: string;
 
 isShow: boolean = false;
 role:string ="admin";
 movie_title:string = "Top 4 movies";
  isHighlighted: boolean = true;
 isItalic: boolean = true;
 textColor : string ='blue';
 fontSize : number = 30;
 isActive: boolean = true;
 isDisabled: boolean = false;
 username: string = ''
 
 movies : Movie[] = [
  {
    title : "Titanic",
    director : "ABC",
    cast : "person1, person2",
    releaseDate: "20th Oct 1990"
  },
  {
    title : "Jurrasic Park",
    director : "MNP",
    cast : "person3, person4",
    releaseDate: "13th Oct 1989"
  },
  {
    title : "SpiderMan",
    director : "ABCDEF",
    cast : "person1, person4",
    releaseDate: "20th May 2000"
  }
 ]
}
 
class Movie{
  title!: string;
  director! :string
  cast!: string;
  releaseDate!: string;
}
 
 
