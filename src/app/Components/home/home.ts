import { Component } from '@angular/core';
import { log } from 'console';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  /**
   * Binding => Binding means connecting data between the component (TypeScript) and the template (HTML) so they can communicate with each other
   * passing data between HTML and TypeScript.
   * We Have Tow Type Of Data Binding
   * 1. One Way Data Binding
   *  1.1 - Text Interpolation =>   {{ value }}
   *  1.2 - Property Binding   =>   [property]="value"
   *  1.3 - Event Binding      =>   (event)="method()"
   * 
   * 2. Tow Way Data Binding
   */

  //1.1 - Text Interpolation =>   {{ value }}
  userName: string = "Mohamed";  //Inside Tage like (<h5>{{userName}}</h5>)
  

  //Property Binding   =>   [property]="value"
  //Attribute like (src , href , alt ,...)
  imageSrc = `./Image/b.jpg`
  imageAlt = `The Image Title`

  // Text Interpolation Binding VS Property Binding
  //<button disabled="{{flag}}" >Go somewhere</button> string will allwse true
  //<button [disabled]="flag" >Go somewhere</button>
  flag: boolean = false;

  //Custome Attribute attr.name
  // <input type="text" [attr.test]="test">
  test: string = 'hello'

  //1.3 - Event Binding      =>   (event)="method()"

showMessage(e:any){
  console.log(e);
}

}
