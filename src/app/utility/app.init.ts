
import { KeycloakService } from "keycloak-angular";




export function initializeKeycloak(keycloak: KeycloakService) {
    return () =>
      keycloak.init({
        config: {
          url: 'http://192.168.56.104:8080/auth',
          realm: 'RealmBack',
          clientId: 'ClientBack'
        },
        initOptions:{
            checkLoginIframe: true,
            checkLoginIframeInterval:25
        }
      });
  }
  