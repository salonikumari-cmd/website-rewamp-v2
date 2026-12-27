import { html, render } from './runtime.js';
import { Component } from './component.js';

render(html`<${Component} />`, document.getElementById('root'));
