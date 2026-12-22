ONLINE EXAMINATION REGISTRATION
Extract all files. Double-click ExamRegistration.html in Chrome or Edge.
The app works offline. Use fictitious details. This is a browser demonstration.
It does not send data to a college. The courses and January 2027 dates are examples.

Source mode
Open the extracted folder containing package.json in VS Code.
Use Node.js 22 with npm. In Command Prompt run
  npm ci
  npm run dev
Open the Local address printed by Vite. The first install needs internet.
Ctrl+C stops the server. Run npm run build to recreate ExamRegistration.html.
index.html is the Vite entry point and needs the dev server.

Walkthrough
1. Choose subjects with empty fields to show six errors.
2. Enter Ananya Rao, 23CS1042, ananya@example.com, 9876543210, CSE, VI.
3. Choose Web Development, Operating Systems and Software Engineering.
4. Review, check the declaration, submit and print or save the receipt as PDF.
5. New registration resets the form. An existing registration number is blocked
   in this tab for this session. Print before leaving the receipt screen.
   Reload clears the form but sessionStorage keeps the duplicate check.
   Close the tab to end the session. Use a new number for another demo.
   If browser storage is blocked, allow it and run via Vite on localhost.

Files
src/main.jsx contains components, hooks, rules and the sample timetable.
src/style.css contains desktop, mobile and print styles.
build.mjs embeds React, icons, fonts, CSS and application code in one HTML file.
NOTICES.txt contains licensing information for bundled dependencies.
