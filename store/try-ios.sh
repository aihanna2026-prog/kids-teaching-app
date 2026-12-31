# Opens the app on a virtual iPhone and takes a picture.
set -e
mkdir -p shots
id=$(xcrun simctl list devices available -j | python3 -c "import json,sys;d=json.load(sys.stdin)['devices'];print([x['udid'] for k in sorted(d) if 'iOS' in k for x in d[k] if x['name'].startswith('iPhone')][-1])")
xcrun simctl boot "$id" || true
xcrun simctl bootstatus "$id"
xcrun simctl install "$id" store/ios/App/build/Build/Products/Debug-iphonesimulator/App.app
xcrun simctl launch "$id" app.soomi.kids
sleep 20
xcrun simctl io "$id" screenshot shots/iphone-1-start.png
