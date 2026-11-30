# Vercel migration preparation

Source repository: https://github.com/shibata1850/ichinoseki-bousai
Verified source commit: d61aa7b8580c12507fef465741de6048734d377d
Public comparison: 5/5 captured JS/CSS assets match after rebuilding with published frontend settings.

Use Node.js 24.x, npm ci, npm run build, output dist. Import this GitHub repository and select the migration branch for initial testing. Existing custom domains have not been moved.

Required environment variable names are listed in .env.example. Populate them through Vercel project settings. Only public frontend anon/EmailJS settings were used in the comparison; do not insert privileged server keys into VITE_ variables. Preview and production settings must be configured deliberately.

LF line endings preserve the verified build. The app source is unchanged. Runtime checks of page routes, images, database reads and mail delivery are still required before domain cutover. No test messages were sent.
