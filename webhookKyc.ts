import express, { Request, Response, NextFunction } from 'express'
import http from 'http'

import crypto from 'crypto'

const WEBHOOK_DIDIT_SECRET = "8DkyAF5BKNYFuiMG3P8hPy5dR2rxROabckgWY1vcGao"

const app = express()

// Middleware parse JSON body và lưu raw body
app.use(express.json({
    verify: (req, res, buf, encoding: BufferEncoding) => {
        if (buf && buf.length) {
            req.rawBody = buf.toString(encoding || "utf8");
        }
    }
})) 

app.post( '/webhook/kyc', ( req: Request, res: Response ) => {

    // Extract headers
    const signature = req.get("X-Signature");
    const timestamp = req.get("X-Timestamp");

    if ( !( "rawBody" in req ) || typeof req.rawBody !== "string" ) {
        return res.status(400).json({ message: "Invalid request body." });
    }

    if ( !signature || !timestamp ) {
        return res.status(401).json({ message: "Missing signature or timestamp." });
    }

    // Verify if timestamp is recent (within 5 minutes)
    const currentTime = Math.floor(Date.now() / 1000);
    const incomingTime = parseInt(timestamp, 10);
    const isRecent = Math.abs(currentTime - incomingTime) <= 300;
    if (!isRecent) {
        return res.status(401).json({ message: "Request timestamp is stale." });
    }   

    // Generate expected signature
    const hmac = crypto.createHmac("sha256", WEBHOOK_DIDIT_SECRET);
    const expectedSignature = hmac.update(req.rawBody).digest("hex");

    // Secure comparison
    const expectedBuffer = Buffer.from(expectedSignature, "utf8");
    const providedBuffer = Buffer.from(signature, "utf8");

    if (!crypto.timingSafeEqual(expectedBuffer, providedBuffer)) {
        return res.status(401).json({ message: "Invalid signature" });
    }

    // Signature valid - process the webhook
    const jsonBody = JSON.parse(req.rawBody);
    console.log('💰 KYC event received:', jsonBody);

    // Xử lý business logic tại đây

    res.status( 200 ).send( 'KYC webhook received' )
} )

const start = () => {
    const server = http.createServer( app )
    const port = 3000

    server.listen( port, () => {
        console.log( `🚀 Server is running on http://localhost:${ port }` )
    } )
}

start()
