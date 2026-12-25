// Einstellungen der DUO-Seite. index.html ist fuer Trio und Duo dieselbe Datei;
// alles, was sich unterscheidet, steht hier (Trio: site-config.js im Hauptordner).
const SITE = {
  key: 'duo',
  title: 'Duo Soullink',
  storage: 'duo',               // Vorsilbe fuer localStorage
  // slot = Schluessel in der Datenbank (autoTeam_<slot>, <slot>_pid ...). Nie aendern,
  // sonst passen die bestehenden Runs nicht mehr. Anzeigenamen: Website -> Ordner.
  players: [
    { slot: 'p1', label: 'Spieler 1', color: '#4fc3f7' },
    { slot: 'p2', label: 'Spieler 2', color: '#f06292' },
  ],
  paths: { runs: '__runs__', folders: '__folders__', global: '_global', active: '_active_run', data: '' },
  runPrefix: 'run_',
  firebase: {
    apiKey: "AIzaSyD7taVvPbBvk-E-nTWeyEvZelmv1TcnzTc",
    authDomain: "bw2-duo.firebaseapp.com",
    databaseURL: "https://bw2-duo-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "bw2-duo",
    storageBucket: "bw2-duo.firebasestorage.app",
    messagingSenderId: "134210605067",
    appId: "1:134210605067:web:cfc953617c238954d7f70e",
  },
  // active: true  = jeder meldet sich mit eigenem Namen und Passwort an
  //                 (Konten einrichten: firebase/ANLEITUNG.md)
  // active: false = ein Passwort fuer alle; es steht hier lesbar und haelt
  //                 niemanden auf, der es darauf anlegt.
  login: { active: false, names: ['Linus', 'Jonah', 'Jannik', 'Glenn'], password: 'Stinker' },
};
