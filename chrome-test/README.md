# Google Chrome Playwright Test

This is a separate Playwright package that opens browsers and navigates to Google.

## Setup

1. Install dependencies: `npm install`
2. Install Playwright browsers: `npx playwright install`

## Running the Tests

- **Default (Chromium)**: `npm test`
- **Default headed**: `npm run test:headed`
- **Google Chrome only**: `npm run test:chrome`
- **Google Chrome headed**: `npm run test:chrome:headed`

## What the Tests Do

Both test files perform the same actions:
1. Open the specified browser
2. Navigate to https://www.google.com
3. Verify the page title contains "Google"
4. Check that the search box is visible
5. Take a screenshot of the homepage

## Browser Configurations

- **Chromium**: Uses Playwright's bundled Chromium browser
- **Google Chrome**: Uses your system-installed Google Chrome browser

## Screenshots

- `google-homepage.png` - Screenshot from Chromium test
- `google-chrome-homepage.png` - Screenshot from Google Chrome test