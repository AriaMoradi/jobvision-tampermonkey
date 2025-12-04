# ArMor's Jobvision Helper

A Tampermonkey userscript that enhances job browsing experience on Jobvision.ir by adding keyboard navigation and automation features.

**Important Notice:** This script was created at a specific point in time and may break at any time due to changes made to the original Jobvision.ir website. Website updates, layout changes, or modifications to the underlying HTML structure could cause the script to malfunction or stop working entirely.

## Features

🎯 **Smart Navigation**
- Navigate through job listings using keyboard shortcuts
- Automatically skip already applied jobs
- Smooth scrolling to highlighted job cards
- Auto-pagination to next page when reaching the end

⌨️ **Keyboard Controls**
- `J` - Move to next unapplied job
- `H` - Move to previous job
- `K` - Quick apply to current job (sends resume and closes modal)
- `R` - Reload the page

🔍 **Visual Indicators**
- Red outline highlights the currently selected job
- Automatic scrolling keeps the selected job in view
- Smart filtering to show only relevant job opportunities

## Installation

### Prerequisites
- [Tampermonkey](https://www.tampermonkey.net/) browser extension
- Chrome, Firefox, Safari, or Edge browser

### Steps
1. Install Tampermonkey extension in your browser
2. Open Tampermonkey dashboard
3. Click "Create a new script"
4. Copy and paste the contents of `jobvision.user.js`
5. Save the script (Ctrl+S)
6. Navigate to [Jobvision.ir jobs section](https://jobvision.ir/jobs/)

## Usage

1. Visit any job listing page on Jobvision.ir
2. Wait for the page to load completely
3. The script will automatically initialize and highlight the first job
4. Use keyboard shortcuts to navigate:

### Typical Workflow
1. Press `J` to move to the next unapplied job
2. Review the job details
3. Press `K` to apply if interested, or `J` to skip to next
4. Script automatically handles pagination when reaching page end

## License

This project is open source and available under the MIT License.

## Disclaimer

This script is designed to enhance user experience while job hunting. Please use responsibly and in accordance with Jobvision.ir's terms of service.