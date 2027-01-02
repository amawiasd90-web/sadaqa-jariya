#!/bin/bash
set -e
sed -i 's#<script src="extra.js"></script>#<script src="extra.js"></script><script src="adhkar.js"></script><script src="tafsir.js"></script><script src="reader.js"></script><script src="khatm.js"></script><script src="nav.js"></script><script src="hisn.js"></script><script src="tasbeeh.js"></script>#' www/index.html
curl -fsSL --retry 3 https://raw.githubusercontent.com/rn0x/Adhkar-json/93dc3fc489e4291da8816265920b3cb7e2c3b569/adhkar.json | jq -c 'map({c:.category,a:(.array|map({t:.text,n:.count,f:.filename}))})' > www/adhkar.json
test -s www/adhkar.json
npm install @capacitor/local-notifications@^6.0.0 @capacitor/haptics@^6.0.0 @capacitor/share@^6.0.0
npm install --no-save quran-meta@7.1.0
node native/tafsir-build.mjs
test -s www/pages.json
test -s www/qtext.json
test -s www/tafsir/saadi.json
J=android/app/src/main/java/org/sadaqa/jariya/amawi
cp native/DhikrPlugin.java $J/DhikrPlugin.java
sed -i 's#</manifest>#<uses-permission android:name="android.permission.VIBRATE"/></manifest>#' android/app/src/main/AndroidManifest.xml
test -s ~/.android/debug.keystore
cp ~/.android/debug.keystore android/app/sadaqa.keystore
sed -i '0,/^android {/s//android {\n    signingConfigs {\n        debug {\n            storeFile file("sadaqa.keystore")\n            storePassword "android"\n            keyAlias "androiddebugkey"\n            keyPassword "android"\n        }\n    }/' android/app/build.gradle
grep -n "sadaqa.keystore" android/app/build.gradle
keytool -list -keystore android/app/sadaqa.keystore -storepass android | grep -i -E "fingerprint|PrivateKeyEntry" || true
