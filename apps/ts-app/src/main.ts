import './index.css' // Tailwind CSS
import { createApp } from './App';

console.log('ts-app initialized in standalone mode');
createApp('#ts-app');

console.log('ts-app i am mounted', window.__MICRO_APP_ENVIRONMENT__, window.microApp);
