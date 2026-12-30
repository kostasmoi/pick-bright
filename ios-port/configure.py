"""Configure the generated Capacitor iOS project without changing Android."""
import json
import os
import pathlib
import plistlib
import re
import subprocess

root = pathlib.Path('ios/App')
app = root / 'App'
info = app / 'Info.plist'
with info.open('rb') as file:
    p = plistlib.load(file)
bundle = os.environ.get('IOS_BUNDLE_ID', 'com.godforgestudios.pickbright')
p['CFBundleDisplayName'] = 'PickBright'
p['NSCameraUsageDescription'] = 'PickBright uses the camera to scan product barcodes and read product labels.'
p['NSPhotoLibraryUsageDescription'] = 'Choose product photos to read barcodes and ingredient labels.'
p['CFBundleURLTypes'] = [{'CFBundleURLName': bundle, 'CFBundleTypeRole': 'Editor', 'CFBundleURLSchemes': [bundle]}]
with info.open('wb') as file:
    plistlib.dump(p, file, sort_keys=False)

# Existing brand icon, exported as an opaque 1024x1024 App Store icon.
icons = app / 'Assets.xcassets' / 'AppIcon.appiconset'
icons.mkdir(parents=True, exist_ok=True)
for old in icons.glob('*.png'):
    old.unlink()
import tempfile
with tempfile.TemporaryDirectory() as tmp:
    jpg = pathlib.Path(tmp) / 'icon.jpg'
    subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', 'best', '-z', '1024', '1024', 'public/icon-512.png', '--out', str(jpg)], check=True)
    subprocess.run(['sips', '-s', 'format', 'png', str(jpg), '--out', str(icons / 'AppIcon.png')], check=True)
(icons / 'Contents.json').write_text(json.dumps({'images': [{'filename': 'AppIcon.png', 'idiom': 'universal', 'platform': 'ios', 'size': '1024x1024'}], 'info': {'author': 'xcode', 'version': 1}}, indent=2))
# Start with iPhone, matching the iPhone-only store media. iPad can be enabled after validation.
pbx = root / 'App.xcodeproj' / 'project.pbxproj'
text = pbx.read_text()
text = re.sub(r'TARGETED_DEVICE_FAMILY = [^;]+;', 'TARGETED_DEVICE_FAMILY = 1;', text)
text = re.sub(r'MARKETING_VERSION = [^;]+;', 'MARKETING_VERSION = 1.0;', text)
build = os.environ.get('IOS_BUILD_NUMBER', '1')
if not re.fullmatch(r'[0-9]+', build):
    raise ValueError('IOS_BUILD_NUMBER must be numeric')
text = re.sub(r'CURRENT_PROJECT_VERSION = [^;]+;', f'CURRENT_PROJECT_VERSION = {build};', text)
pbx.write_text(text)
