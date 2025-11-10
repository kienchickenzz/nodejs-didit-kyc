import express, { Request, Response } from 'express'
import http from 'http'

const app = express()

app.use( express.json() )

app.get( '/callback/kyc', ( req: Request, res: Response ) => {

    // Xử lý business logic tại đây
    console.log( '💰 KYC callback received' )

    res.status( 200 ).send( 'KYC callback received' )
} )

const start = () => {
    const server = http.createServer(app);
    const port = 3001

    server.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
}

start()
