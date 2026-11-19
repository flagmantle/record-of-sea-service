# Submitting Askel to the App Store, step by step

You do not need a Mac. A cloud Mac builds and uploads the app (`.github/workflows/ios-release.yml`).

## Before you start: who is the seller?
If you enrol as an **individual**, your legal name shows on the App Store page as the seller. If you enrol as an **organisation** (needs a registered company and a D-U-N-S number), the company name shows instead. Decide before paying.

## Part 1: on your phone (about 15 minutes, then a wait)
1. Install the **Apple Developer** app, sign in with your Apple ID (two-factor on), and tap **Enrol**.
2. Choose Individual, verify your identity with your ID, and pay US$99 a year.
3. Wait for the "Welcome to the Apple Developer Program" email (a few hours to 2 days).

## Part 2: on a laptop (about 1 hour)
1. **Register the app ID.** Go to developer.apple.com > Account > Certificates, Identifiers & Profiles > Identifiers > **+** > App IDs > App. Description: Askel. Bundle ID (Explicit): `au.com.askel.app`.
2. **Create the app.** Go to appstoreconnect.apple.com > Apps > **+** > New App. Platform iOS, name "Askel: Sea Service Log", language English (Australia), bundle ID `au.com.askel.app`, SKU `askel-ios`.
3. **Create an API key.** App Store Connect > Users and Access > Integrations > App Store Connect API > Team Keys > **+**. Name it "GitHub", access **Admin**. Copy the **Issuer ID** (above the list) and the **Key ID**, then **Download** the `.p8` file. You can only download it once.
4. **Find your Team ID.** developer.apple.com > Account > Membership details > Team ID (10 characters).
5. **Add four secrets** in GitHub: repository > Settings > Secrets and variables > Actions > New repository secret:
   - `APPSTORE_KEY_ID` = the Key ID
   - `APPSTORE_ISSUER_ID` = the Issuer ID
   - `APPSTORE_KEY_P8` = open the `.p8` file in a text editor and paste all of it, including the BEGIN and END lines
   - `APPLE_TEAM_ID` = the Team ID
6. **Run the build.** GitHub > Actions > "iOS release (TestFlight)" > Run workflow. It takes about 10 minutes. If it fails, send me the log and I will fix it. First runs often need one or two fixes.
7. **Test on your iPhone.** In App Store Connect > TestFlight, the build appears after processing (10 to 30 minutes). Add yourself under Internal Testing, install TestFlight on your phone, and install Askel. Test logging, signing and settings.

## Part 3: the listing and review (about 1 hour, then a 1 to 3 day wait)
1. In App Store Connect > your app > the iOS version, paste in the text from `docs/APP_STORE_LISTING.md`.
2. Upload the screenshots from `store/apple-6.9/` and `store/apple-6.7/` (nine each, in filename order).
3. Fill in **App Privacy** with the answers in the listing file, set the age rating, and add the Support and Privacy URLs.
4. Under **Build**, choose the TestFlight build you tested.
5. Add review contact details and the review notes, then **Submit for Review**.
6. If Apple rejects it, they say why. Send me the message and I will help you fix and reply.

## Before real users arrive
- Turn on "Confirm email" in Supabase and set up your own sending address (see `docs/EMAIL_SETUP.md`).
- Make sure `hello@askel.com.au` receives mail, since the support page and the review notes point to it.
