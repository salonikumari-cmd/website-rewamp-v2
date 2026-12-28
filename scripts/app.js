import { html, render } from './runtime.js';
import { Component } from './component.js';

const root = document.getElementById('root');
const page = (root && root.getAttribute('data-page')) || 'home';
if (root) root.textContent = '';
render(html`<${Component} page=${page} />`, root);
