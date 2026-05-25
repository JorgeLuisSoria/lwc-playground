import { LightningElement } from 'lwc';

export default class ConditionalRendering extends LightningElement {

    conditional = false;

    toggleHandler(event) {
        this.conditional = event.target.checked;
    }

}