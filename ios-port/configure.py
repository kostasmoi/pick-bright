"""Configure the generated Capacitor iOS project without changing Android."""
import json
import os
import pathlib
import plistlib
import re
import shutil

root = pathlib.Path('ios/App')
app = root / 'App'
info = app / 'Info.plist'
with info.open('rb') as file:
    p = plistlib.load(file)
bundle = os.environ.get('IOS_BUNDLE_ID', 'com.moysiadis.pickbright')
p['CFBundleDisplayName'] = 'PickBright'
p['NSCameraUsageDescription'] = 'PickBright uses the camera to scan product barcodes and read product labels.'
p['NSPhotoLibraryUsageDescription'] = 'Choose product photos to read barcodes and ingredient labels.'
p['CFBundleURLTypes'] = [{'CFBundleURLName': bundle, 'CFBundleTypeRole': 'Editor', 'CFBundleURLSchemes': [bundle]}]
google = pathlib.Path('ios-port/google-client-id.txt')
if google.exists():  # Google's page comes back to the app through this address
    p['CFBundleURLTypes'].append({'CFBundleURLName': 'google', 'CFBundleTypeRole': 'Editor', 'CFBundleURLSchemes': ['.'.join(reversed(google.read_text().strip().split('.')))]})
p['NSHumanReadableCopyright'] = '© 2026 GodForge Studios - Konstantinos Moysiadis'
p['UIUserInterfaceStyle'] = 'Light'  # one light design, so the clock stays dark and readable
p['ITSAppUsesNonExemptEncryption'] = False  # only HTTPS
p['UISupportedInterfaceOrientations'] = ['UIInterfaceOrientationPortrait']
p['UIRequiredDeviceCapabilities'] = ['arm64']
p['CFBundleLocalizations'] = ['en', 'el', 'nl', 'fr', 'de', 'pl', 'ro', 'tr', 'uk', 'ar', 'zh-Hans']
with info.open('wb') as file:
    plistlib.dump(p, file, sort_keys=False)

# Brand icon and opening screen, rendered from public/icon.svg and src/art/splash.webp.
art = pathlib.Path('ios-port/assets')
icons = app / 'Assets.xcassets' / 'AppIcon.appiconset'
for old in icons.glob('*.png'):
    old.unlink()
shutil.copy(art / 'icon.png', icons / 'AppIcon.png')
(icons / 'Contents.json').write_text(json.dumps({'images': [{'filename': 'AppIcon.png', 'idiom': 'universal', 'platform': 'ios', 'size': '1024x1024'}], 'info': {'author': 'xcode', 'version': 1}}, indent=2))
splash = app / 'Assets.xcassets' / 'Splash.imageset'
for old in splash.glob('*.png'):
    old.unlink()
shutil.copy(art / 'splash.png', splash / 'splash.png')
(splash / 'Contents.json').write_text(json.dumps({'images': [{'filename': 'splash.png', 'idiom': 'universal', 'scale': '1x'}], 'info': {'author': 'xcode', 'version': 1}}, indent=2))

# Start with iPhone, matching the iPhone-only store media. iPad can be enabled after validation.
pbx = root / 'App.xcodeproj' / 'project.pbxproj'
text = pbx.read_text()
text = re.sub(r'TARGETED_DEVICE_FAMILY = [^;]+;', 'TARGETED_DEVICE_FAMILY = 1;', text)
text = re.sub(r'MARKETING_VERSION = [^;]+;', 'MARKETING_VERSION = 1.0.1;', text)
text = re.sub(r'IPHONEOS_DEPLOYMENT_TARGET = [^;]+;', 'IPHONEOS_DEPLOYMENT_TARGET = 16.4;', text)
build = os.environ.get('IOS_BUILD_NUMBER', '1')
if not re.fullmatch(r'[0-9]+', build):
    raise ValueError('IOS_BUILD_NUMBER must be numeric')
text = re.sub(r'CURRENT_PROJECT_VERSION = [^;]+;', f'CURRENT_PROJECT_VERSION = {build};', text)
# Sign in with Apple, only when accounts are on. The App ID and the provisioning profile need the same capability.
if os.environ.get('IOS_ACCOUNTS') == '1':
    (app / 'App.entitlements').write_bytes(plistlib.dumps({'com.apple.developer.applesignin': ['Default']}))
    text = text.replace('INFOPLIST_FILE = App/Info.plist;', 'CODE_SIGN_ENTITLEMENTS = App/App.entitlements;\n\t\t\t\tINFOPLIST_FILE = App/Info.plist;')
pbx.write_text(text)
