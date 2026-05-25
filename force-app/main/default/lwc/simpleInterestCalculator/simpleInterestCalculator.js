import { LightningElement } from 'lwc';

export default class SimpleInterestCalculator extends LightningElement {
    currentOutput;
    principal;
    rateOfInterest;
    numberOfYears;

    /**
     * 
     */
    principalChangeHandler(event) {
        this.principal = parseInt(event.target.value);
    }
    timeChangeHandler(event) {
        this.numberOfYears = parseInt(event.target.value);
    }
    rateChangeHandler(event) {
        this.rateOfInterest = parseInt(event.target.value);
    }
    calculateSIHandler() {
        this.currentOutput = 'Simple Interest is: ' + (this.principal * this.rateOfInterest * this.numberOfYears) / 100; 
    }

}