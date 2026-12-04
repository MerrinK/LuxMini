npx @react-native-community/cli init LuxMini

npm install graceful-fs

rm -rf LuxMini/.git

cd ios && pod install && cd ..

npm install react-native-keyboard-aware-scroll-view
npm install react-native-safe-area-context
npm install react-native-orientation-locker
npm install react-native-modal
npm install react-native-simple-toast
npm install react-native-text-ticker 

npx react-native run-ios
npx react-native run-android


// Reset
rm -rf node_modules package-lock.json
cd ios && rm -rf Pods Podfile.lock

rm -rf ~/Library/Developer/Xcode/DerivedData
cd ..

npm install
npx react-native start --reset-cache


// Doctor
npx react-native doctor
npx react-native doctor --fix



// Install Pods
pod install
pod install --repo-update

// Run
npx react-native run-ios
npx react-native run-android
npm run ios
npm start
npx react-native run-ios --device "iPhone 15 Pro"   


ipconfig getifaddr en0

adb devices
List of devices attached
R8U4Q8UW6HWOXCHM        device

// Go to wireless debugging get the ip address and port
adb connect 192.168.1.14:33687


cd android && ./gradlew --stop && cd ..
cd android  && ./gradlew clean && cd ..


cd android && ./gradlew :app:assembleRelease && cd ..
npx react-native run-android --mode=release


-------------------------------------------------
// Block screenshots / screen recording / recent-apps preview on all screens.
LuxGen/android/app/src/main/java/com/luxgen/MainActivity.kt
-------------------------------------------------
override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(null)
    // Block screenshots / screen recording / recent-apps preview on all screens.
    window.setFlags(
      WindowManager.LayoutParams.FLAG_SECURE,
      WindowManager.LayoutParams.FLAG_SECURE,
    )
  }
-------------------------------------------------------------------------------
ios/LuxGen/ AppDelegate.swift
-------------------------------------------------------------------------------
enableScreenshotProtection()
observeScreenCapture()
-------------------------------------------------------------------------------


./gradlew :app:assembleRelease
android/app/build/outputs/apk/bundle/release/

------------------------------------------------------------------------------
cd android && ./gradlew bundleRelease && cd ..
-------------------------------------------------------------------------------
android/app/build.gradle
-------------------------------------------------------------------------------
defaultConfig {
        applicationId "com.luxgen"
        minSdkVersion rootProject.ext.minSdkVersion
        targetSdkVersion rootProject.ext.targetSdkVersion
        versionCode 10
        versionName "1.0"
    }
-------------------------------------------------------------------------------
ios/[Project].xcodeproj/project.phxproj
-------------------------------------------------------------------------------
MARKETING_VERSION=3
MARKETING_VERSION=3
-------------------------------------------------------------------------------
cd android && ./gradlew bundleRelease && cd ..
cd android && ./gradlew app:bundleRelease && cd ..
android/app/build/outputs/bundle/release/app-release.aab
cd android && ./gradlew app:bundleRelease --max-workers=2 && cd ..

./scripts/consul.sh stop 
./scripts/redis.sh stop 
./scripts/consul.sh start 
./scripts/redis.sh start
python run_dev.py
lsof -i :8001
lsof -ti :8001 | xargs kill -9

// Theme
// npm install react-native-appearance #dont use this

// Screens
npm install react-native-screens
// SVG

npm install react-native-svg
npm install react-native-feather
https://feathericons.com/ 

// Drawer
npm install @react-navigation/drawer  --legacy-peer-deps
npm install @react-navigation/native --legacy-peer-deps
npm install @react-navigation/stack --legacy-peer-deps

npm install @react-navigation/native-stack --legacy-peer-deps
npm install react-native-gesture-handler --legacy-peer-deps
npm install react-native-permissions --legacy-peer-deps
npm install react-native-reanimated --legacy-peer-deps
npm install react-native-safe-area-context --legacy-peer-deps
npm install react-native-screens --legacy-peer-deps
npm install react-native-vector-icons --legacy-peer-deps    
npm install react-native-worklets --legacy-peer-deps
npm i --save-dev @types/react-native-vector-icons --legacy-peer-deps



// Toast
npm install react-native-simple-toast --legacy-peer-deps

// Select option List
npm install react-native-dropdown-select-list --legacy-peer-deps

// Date
npm install react-native link @react-native-community/datetimepicker --legacy-peer-deps

// npm install react-native link @react-native-community/datetimepicker

// Axios
npm install axios --legacy-peer-deps

// Date-fns
npm install date-fns --legacy-peer-deps

npm install react-native-image-picker --legacy-peer-deps

npm install react-native-dropdown-country-picker --legacy-peer-deps

import { Wifi } from 'react-native-feather'
import { countries, _getFlag } from './_inc/_lib/enhanced';

const countries = [{"name":"Malaysia","dial_code":"+60","code":"MY","flag":"🇲🇾"},{"name":"India","dial_code":"+91","code":"IN","flag":"🇮🇳"},]

--------------------------------------------------------------------------

// Image
npm i react-native-image-zoom-viewer

npm install react-native-fast-image --legacy-peer-deps

npm i --save react-native-timeline-flatlist --legacy-peer-deps

npm install react-native-orientation-locker --legacy-peer-deps

npm install  --save react-native-device-number --legacy-peer-deps

// Font
npm install react-native-fonts --legacy-peer-deps
npm install react-native-asset --legacy-peer-deps
npx react-native-asset --legacy-peer-deps

// Storage
npm install react-native-encrypted-storage

// Biometrics
npm install react-native-biometrics --legacy-peer-deps


// Firebase
npm install @react-native-firebase/app --legacy-peer-deps
npm install @react-native-firebase/auth --legacy-peer-deps
npm install @react-native-firebase/firestore --legacy-peer-deps
npm install @react-native-firebase/messaging --legacy-peer-deps
npm install @react-native-firebase/storage --legacy-peer-deps
npm install @react-native-firebase/database --legacy-peer-deps
npm install @react-native-firebase/crashlytics --legacy-peer-deps
npm install @react-native-firebase/analytics
npm install @react-native-firebase/remote-config



//  Install the react-native-apple-authentication package
npm install @invertase/react-native-apple-authentication


 --legacy-peer-deps

npm install react-native-modal --legacy-peer-deps



// Storage
npm install react-native-encrypted-storage

// Biometrics
npm install react-native-biometrics

npm install react-native-simple-toast
npm install react-native link @react-native-community/datetimepicker --legacy-peer-deps
mpm install axios
mpm install date-fns


// Select option List
npm install react-native-dropdown-select-list

npm install react-native-image-picker

npm i react-native-fast-image --legacy-peer-deps
npm i react-native-fast-image --force

npm i react-native-text-ticker --legacy-peer-deps

npm i react-native-text-ticker --force



npm install @react-native-async-storage/async-storage@1.21.0  --legacy-peer-deps
android/build.gradle
repositories {
    google()
    mavenCentral()
    maven { url 'https://www.jitpack.io' }
}
// import AsyncStorage from '@react-native-async-storage/async-storage';
// await AsyncStorage.setItem('key', 'value');
// const value = await AsyncStorage.getItem('key');


-------------------------------------------------------------------------------

npm install react-native-maps --save-exact
npm install react-native-android-location-services-dialog-box  --save-exact --legacy-peer-deps
npm install @react-native-community/geolocation --legacy-peer-deps

npm install react-native-maps-directions --legacy-peer-deps

npm install @mapbox/polyline --legacy-peer-deps
npm install --save-dev @types/mapbox__polyline --legacy-peer-deps

npm install haversine --legacy-peer-deps -- to calculate the distance between two points
npm install --save-dev @types/haversine --legacy-peer-deps


<key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
<string>We need your location to show on the map.</string>

<key>NSLocationWhenInUseUsageDescription</key>
<string>We need your location to show your position on the map.</string>

<key>NSLocationAlwaysUsageDescription</key>
<string>We need your location to show on the map.</string>
<key>io.fabric.ApiKey</key>
<string>AIzaSyAbPKnHvrU1co8j61VBLcAFRJH-uRGXvpg</string>
<key>GMSApiKey</key>
<string>AIzaSyAbPKnHvrU1co8j61VBLcAFRJH-uRGXvpg</string>



    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />

    <application
    <meta-data
android:name="com.google.android.geo.API_KEY"
android:value="AIzaSyAbPKnHvrU1co8j61VBLcAFRJH-uRGXvpg" />


source 'https://github.com/CocoaPods/Specs.git'

pod deintegrate
pod install --repo-update


-------------------------------------------------------------------------------

npm install @react-native-community/slider --legacy-peer-deps
npm i --save react-native-slider --legacy-peer-deps
npm install @react-native-feather --legacy-peer-deps




-------------------------------------------------------------------------------
// Notification
npm install react-native-websocket --legacy-peer-deps
npm install socket.io-client --legacy-peer-deps


npm install socket.io-client @types/socket.io-client  --legacy-peer-deps
npm install react-native-onesignal  --legacy-peer-deps
npm install --save react-native-push-notification --legacy-peer-deps
npm i --save-dev @types/react-native-push-notification --legacy-peer-deps
npm i @react-native-community/push-notification-ios --legacy-peer-deps

npm i react-native-star-rating-widget --legacy-peer-deps



npm install react-native-device-info  --legacy-peer-deps
pod install --repo-update
cd ios && pod install --repo-update && cd ..


ipconfig
ipconfig getifaddr en0
192.168.4.146
192.168.1.13
npx react-native start --host 192.168.43.206
npx react-native run-android


npm install react-native-navigation-bar-color  --legacy-peer-deps


------------------------------------------------------------
adb devices

List of devices attached
R8U4Q8UW6HWOXCHM        device

ipconfig
ipconfig getifaddr en0
192.168.1.12
adb connect 192.168.1.12:39851
connected to 192.168.1.12:39851
------------------------------------------------------------
USB Debugging (Security Settings)
Settings → Additional Settings → Developer Options → Turn on “Install via USB”.
Settings → Privacy Protection → Special app access → Install unknown apps.
------------------------------------------------------------
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
------------------------------------------------------------

ipconfig getifaddr en0
adb devices

List of devices attached R8U4Q8UW6HWOXCHM 
device emulator-5554 offline
------------------------------------------------------------
Wifi
enable wifi debugger
adb connect 10.100.71.148:2343 
------------------------------------------------------------
adb -s R8U4Q8UW6HWOXCHM tcpip 5555
restarting in TCP mode port: 5555

adb tcpip 5555
------------------------------------------------------------
Hotspot 
ipconfig getifaddr en0 
Settings → Developer options → Wireless debugging -> IP address & Port
adb connect 192.168.1.14:5555 
------------------------------------------------------------
adb devices
adb -s R8U4Q8UW6HWOXCHM tcpip 5555
adb connect 192.168.1.14:5555 
adb connect 192.0.0.4:5555 
adb disconnect
adb devices
npx react-native run-android
adb -s 192.0.0.4:5555 install -r android/app/build/outputs/apk/debug/app-debug.apk
------------------------------------------------------------

xcrun xctrace list devices
== Devices ==
Merrin’s MacBook Air (36C09CFA-E756-5494-B85A-52D436694F97)
CIBIL’s iPhone (26.5.2) (00008140-00092C223C8B001C)

npx react-native run-ios --udid "00008140-00092C223C8B001C"
------------------------------------------------------------


adb tcpip 5555
adb shell ip route  
adb connect 

------------------------------------------------------------
gradle.properties
# newArchEnabled=false
adb reverse tcp:8081 tcp:8081
adb install
npx react-native run-android
------------------------------------------------------------

npx react-native run-android
adb devices      
adb kill-server  
adb start-server  



Find the real error
./gradlew assembleDebug --stacktrace
or
./gradlew app:assembleDebug --info

adb logcat -c   
adb logcat | grep -i react 





base64 -i Inter_Thin.ttf | pbcopy
base64 -i Inter_Thin.ttf -o aaa.txt


cd /Users/merrink/Documents/Merrin/FS_LuxeGenApp/LuxeGen/android
./gradlew --stop
cd ..
npx react-native run-android

cd android
adb uninstall com.mabillcustomer
adb install -r app/build/outputs/apk/release/app-release.apk


npm install @react-native-camera-roll/camera-roll
npm install react-native-share
npm install react-native-fs
npm install react-native-linear-gradient
npm install react-native-webview

npm install react-native-razorpay
npm install react-native-inappbrowser-reborn
npm install react-native-wheel-color-picker
npm install @notifee/react-native
npm install react-native-switch
--legacy-peer-deps



adb logcat -d -t 200 '*:E' ReactNativeJS:V ReactNative:V AndroidRuntime:E libc:E 2>/dev/null | tail -n 200
