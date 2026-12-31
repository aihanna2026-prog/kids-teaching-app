# Opens the app on the virtual phone, taps start and takes pictures. Fails if the app isn't running.
set -e
mkdir -p shots
adb install -r out/soomi-test.apk
adb shell svc wifi disable || true
adb shell svc data disable || true
# The virtual phone's own home screen can hang and cover the app with a message
adb shell settings put global hide_error_dialogs 1
adb shell am force-stop com.google.android.apps.nexuslauncher || true
adb logcat -c
adb shell am start -W -n app.soomi.kids/.MainActivity
sleep 25
adb exec-out screencap -p > shots/android-1-start.png
size=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); w=${size%x*}; h=${size#*x}
adb shell input tap $((w / 2)) $((h * 72 / 100))
sleep 6
adb exec-out screencap -p > shots/android-2-map.png
front() { adb shell dumpsys activity activities | grep -m1 -E 'topResumedActivity|ResumedActivity' | grep -q app.soomi.kids; }
adb shell input tap $((w * 32 / 100)) $((h * 35 / 100))
sleep 5
adb exec-out screencap -p > shots/android-3-lesson.png
adb shell input keyevent KEYCODE_BACK
sleep 3
adb exec-out screencap -p > shots/android-4-back-to-map.png
adb shell input keyevent KEYCODE_BACK
sleep 3
adb exec-out screencap -p > shots/android-5-back-to-start.png
front || { echo 'Back left the app too early'; exit 1; }
adb shell pidof app.soomi.kids
if cmp -s shots/android-1-start.png shots/android-2-map.png; then echo 'The start button did nothing'; exit 1; fi
adb shell input keyevent KEYCODE_BACK
sleep 2
if front; then echo 'Back on the first screen did not leave the app'; exit 1; fi
adb logcat -d | grep -iE "Capacitor/Console|chromium|AndroidRuntime" | tail -40 > shots/android-log.txt || true
