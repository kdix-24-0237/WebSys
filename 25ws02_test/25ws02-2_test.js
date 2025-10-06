const { chromium, devices } = require('playwright');

(async () => {
    const PORT = process.env.PORT || 1880;

    const browser = await chromium.launch();
    const page = await browser.newPage();
    let txt;

    await page.goto(`http://localhost:${PORT}/02/hello`);
    txt = await page.locator('p >> nth=0').textContent();
    await assert(txt, 'world!', 'p要素のテキスト');  

    await browser.close();
})()

function assert(actual, expected, message) {
    if(actual === expected) {
        console.log(`${actual}==${expected} ${message}: \x1b[32mOK\x1b[39m`);
    } else {
        console.log(`${actual}!=${expected} ${message}: \x1b[31mNG\x1b[39m`);
        process.exit(1);
    }
}

