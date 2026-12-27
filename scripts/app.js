import { html, render } from './runtime.js';
import { Component } from './component.js';

const root = document.getElementById('root');
if (root) root.textContent = '';
render(html`<${Component} />`, root);
