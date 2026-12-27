VEJRÖV — fresh GitHub Pages build
A clean replacement for the previous visual mockup. Built as a static site for GitHub Pages.
Included
index.html — landing page, archive grid, submission form
membership.html — honest access-request page (no fake login)
style.css — responsive design; pure black base #000000
script.js — mobile navigation, form handling, optional Cloudinary photo upload
assets/vejrov-logo.png — latest VEJRÖV emblem supplied for this build
Publish
Upload the contents of this folder to the root of vejrovaslan-ops/find-vejrov.
In GitHub, open Settings → Pages.
Set source to Deploy from a branch, branch main, folder / (root).
Save and wait for Pages to deploy.
Photo uploads
The form can open an email draft to vejrovaslan@gmail.com. To upload a selected photo first:
Create an unsigned upload preset in Cloudinary.
Put your Cloudinary cloud name in CLOUDINARY_CLOUD_NAME in script.js.
Put the unsigned preset name in CLOUDINARY_UPLOAD_PRESET.
Restrict the preset to image uploads and set an upload size limit in Cloudinary.
The form does not create user accounts or store submissions in a database. The membership page explicitly says authentication is not connected. Do not collect passwords until a real authentication backend is implemented.
Theme
The global background is --black: #000000 in style.css; meta theme-color is also #000000.
