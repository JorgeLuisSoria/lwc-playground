import { LightningElement, track } from 'lwc';

export default class HelloForEach extends LightningElement {
    @track contacts = [
        {
            Id: 1,
            Name: 'Jorge Soria',
            Title: 'Developer'
        },
        {
            Id: 2,
            Name: 'Jessica Gorveña',
            Title: 'Psychologist'
        },
        {
            Id: 3,
            Name: 'Esteban Soria',
            Title: 'Kid'
        }        
    ];
}