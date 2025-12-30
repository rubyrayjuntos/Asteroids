from playwright.sync_api import sync_playwright
import os

def verify_focus_styles():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Load the local index.html directly
        # Use absolute path
        cwd = os.getcwd()
        page.goto(f"file://{cwd}/index.html")

        # Wait for button to be visible
        page.wait_for_selector("#start-button")

        # Focus on the Start Game button
        page.focus("#start-button")

        # Take a screenshot of the Start Screen
        page.screenshot(path="verification/focus_style.png")

        print("Screenshot saved to verification/focus_style.png")
        browser.close()

if __name__ == "__main__":
    verify_focus_styles()
