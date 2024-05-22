
import { KeycloakService } from "keycloak-angular";




export function initializeKeycloak(keycloak: KeycloakService) : () => Promise<boolean>{
    return () =>
      keycloak.init({
        config: {
          url: 'http://192.168.56.108:8080/realms/RealmBack',
          realm: 'RealmBack-realm',
          clientId: 'RealmBack Realm'
        },
        initOptions: {
          onLoad: 'check-sso',
          silentCheckSsoRedirectUri: window.location.origin + '/assets/silent-check-sso.html'
        }
      });
  }
  