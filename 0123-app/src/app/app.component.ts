import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = '0123-app';

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    // Question1

// <way1>
// let arr=[3,5,7,9];
// for(let i=0; i<=arr.length; i++){
//     console.log(arr[i]);
// }

// <way2>
// let arr=[3,5,7,9];
// arr.forEach((item,index) => {
//   console.log(arr[index]);

// });


// Question2

// let arr = ["a","b","c","d"];
// let answer2=arr.length
// console.log(answer2)
// console.log(arr[arr.length-1])

// Question3

let arr = [1,2,3];
arr.push(4)
console.log(arr)


  }
}
