import Button from '../../commons/button/Button.js';
import Details from '../../commons/details/Details.js';

export default class WrapNative extends HTMLElement {
	/*
		@Attributes:
			[data-is] // 'button', 'details'
		@Children:
			- <button>
			- <details>
		@Descripton:
			This custom element is used to call the Button|Details constructor to modify a nested <button> or <details> element
		@Use:
			<ce-native><button data-html="icon-beforeend" data-icon="&#10132;">Click</button></ce-native>
	*/

	_log = true

	constructor() {
		super()
		if (this._log) console.log('constructor()')
	}

	connectedCallback() {
		if (this._log) console.log('connectedCallback()')

		if (!this.dataset.is && this.children.length === 1) {
			this.dataset.is = this.children[0].tagName.toLowerCase()
		}

		switch (this.dataset.is) {
			case 'button':
				this.element = this.querySelector('button')
				new Button({ element: this.element })
				break;
			case 'details':
				this.element = this.querySelector('details')
				new Details({ element: this.element })
				break;
			default:
				console.error(`this.dataset.is = ${this.dataset.is}`)
		}
	}
}