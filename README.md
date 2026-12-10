# Haushaltsbuch – Android-App

Einnahmen und Ausgaben eintragen, Monatssaldo, Kategorien, Jahresverlauf, Excel-Export und -Import.
Die Daten bleiben auf dem Handy.

## App installieren

1. Auf dem Handy die Seite **Releases** dieses Repositorys öffnen (rechts auf der GitHub-Startseite).
2. Beim neuesten Eintrag `Haushaltsbuch.apk` antippen und herunterladen.
3. Die Datei öffnen. Android fragt einmalig, ob Apps aus dieser Quelle installiert werden dürfen: erlauben.

## Daten aus der alten Version übernehmen

In der bisherigen Version (Claude-Artefakt) **„Als Excel sichern“** tippen, dann in der App
**„Excel/CSV importieren“** und die Datei auswählen.

## Aufbau

- `www/index.html` – die komplette App (HTML, CSS, JavaScript)
- `android/` – Android-Hülle (Capacitor)
- `.github/workflows/android.yml` – baut bei jedem Push automatisch die APK und veröffentlicht sie als Release

Lokal bauen (Node 24, JDK 21, Android SDK): `npm ci && npm run sync && cd android && ./gradlew assembleDebug`
