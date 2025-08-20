import {hydrateRoot} from 'react-dom/client';
import App from './App.js';
import { createElement as h } from 'react';


hydrateRoot(document.getElementById('root'), h(App));

