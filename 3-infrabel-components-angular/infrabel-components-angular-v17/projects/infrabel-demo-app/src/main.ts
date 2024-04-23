import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { StorageKey } from '../../infrabel-components-angular/src/lib/config.service';

const xhttp = new XMLHttpRequest();
xhttp.onreadystatechange = () => {
  if (xhttp.readyState === 4 && xhttp.status === 200) {
    sessionStorage.setItem(
      StorageKey.SESSION_CONFIGURATION,
      xhttp.responseText,
    );
  }
};
xhttp.open('GET', 'assets/config/config.json', true);
xhttp.send();

bootstrapApplication(AppComponent, appConfig).catch((err) =>
  console.error(err),
);

