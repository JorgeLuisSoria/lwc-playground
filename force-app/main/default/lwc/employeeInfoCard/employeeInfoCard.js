import { LightningElement } from 'lwc';

export default class EmployeeInfoCard extends LightningElement {

    showForm = true;
    name;
    age;
    salary;

    // Event Handlers - for control values in JS (data binding)
    nameHandler(event) {
        this.name = event.target.value;
    }

    ageHandler(event) {
        this.age = event.target.value;
    }

    salaryHandler(event) {
        this.salary = event.target.value;
    }

    submitInfo() {
        this.showForm = false;
    }

    clearDetails() {
        this.showForm = true;
        this.name = null;
        this.age = null;
        this.salary = null;
    }

}