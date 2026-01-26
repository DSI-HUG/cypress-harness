import '@angular/compiler';

import { provideZoneChangeDetection } from "@angular/core";
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideNativeDateAdapter } from '@angular/material/core';

bootstrapApplication(AppComponent, {
    providers: [
        provideZoneChangeDetection(),
        provideNativeDateAdapter()
    ]
}).catch(err => console.error(err));
