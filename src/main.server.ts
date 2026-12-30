import './server-globals';
import { mergeApplicationConfig } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

/** Only the build runs this, to write each page's HTML. There is no server of our own. */
const config = mergeApplicationConfig(appConfig, { providers: [provideServerRendering()] });

export default () => bootstrapApplication(AppComponent, config);
