import puppeteer from "puppeteer"

export async function screenShotCard(htmlCard:string):Promise<Buffer>{
    try{
        const browser= await puppeteer.launch()
        const page= await browser.newPage()

        await page.setViewport({ width: 600, height: 340 })

        await page.setContent(htmlCard, { waitUntil: "networkidle0" })

         const screenshot = Buffer.from(await page.screenshot({
                            type: "png",
                            clip: { x: 0, y: 0, width: 600, height: 340 },
                            }))

        await browser.close()

        return screenshot

    }catch(error){
        console.log(error)
        throw new Error
        
    }
}