import admin, { ServiceAccount } from 'firebase-admin';
import serviceAccount from './firebase.json';

class FirebaseObject {
  public firestore;
  public auth;

  constructor() {
    if (!admin.apps.length) {
      admin.initializeApp({
      credential: admin.credential.cert(serviceAccount as ServiceAccount),
      });
    }

    this.firestore = admin.firestore();
    this.auth = admin.auth();
  }
}

const firebaseClient = new FirebaseObject();
export default firebaseClient;