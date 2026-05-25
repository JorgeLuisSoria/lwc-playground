import { LightningElement } from 'lwc';

export default class HelloWorld extends LightningElement {
    greeting;
    inputChangeHandler(event) {
        this.greeting = event.target.value;
    }
}