NATIVE_INSTALL_LOCATION := ~/firefox-newtab-dist

folder_structure:
	mkdir -p dist
	mkdir -p dist/native

extension: folder_structure
	(cd extension/src && bsdtar -acf ../../dist/tim-newtab.zip *)

install_native_manifest: folder_structure
	mkdir -p ~/.mozilla/native-messaging-hosts
	node native/install/rectify_manifest.js native/src/manifest.json $(NATIVE_INSTALL_LOCATION) > dist/native/manifest.json
	cp dist/native/manifest.json ~/.mozilla/native-messaging-hosts/lutris_recently_played.json

install_native_script: folder_structure
	mkdir -p $(NATIVE_INSTALL_LOCATION)
	cp native/src/*.js $(NATIVE_INSTALL_LOCATION)

install_native: install_native_manifest install_native_script