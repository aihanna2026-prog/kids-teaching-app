# Opens the app on the virtual phone, taps start and takes pictures. Fails if the app isn't running.
set -e
mkdir -p shots
adb install -r out/nirig-test.apk
adb shell svc wifi disable || true
adb shell svc data disable || true
adb logcat -c
adb shell am start -W -n app.nirig.kids/.MainActivity
sleep 25
adb exec-out screencap -p > shots/android-1-start.png
size=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); w=${size%x*}; h=${size#*x}
adb shell input tap $((w / 2)) $((h * 72 / 100))
sleep 6
adb exec-out screencap -p > shots/android-2-map.png
adb shell input keyevent KEYCODE_BACK
sleep 3
adb exec-out screencap -p > shots/android-3-back.png
adb shell pidof app.nirig.kids
adb logcat -d | grep -iE "Capacitor/Console|chromium|AndroidRuntime" | tail -40 > shots/android-log.txt || true
