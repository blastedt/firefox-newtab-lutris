# New Tab Stuff

My new tab page. 

Features: top sites, lutris connectivity

~[Screenshot of the new tab page with Lutris games added](/visual.png)

## Building

### Updating the Lutris connectivity

`make install_native`


### Updating the Mozilla extension 
1. `make extension`
2. Navigate to the [Mozilla Developer Addon Dashboard](https://addons.mozilla.org/en-US/developers/addons)
3. Select "Tim's New Tab", then "Upload New Version".
4. Upload `./dist/tim-newtab.zip`.
5. Wait for approval.
6. Click "Manage Status & Versions".
7. Click the new version.
8. Click the `.xpi` file in the Files section. Firefox will ask to install the extension.


## Can I have this?

I mean, I guess you could if you downloaded it and did those steps. It's a public archive. I'm not going to help you with it (as of 12/26).

## License

I am not licensing the code at present - this is mine alone.