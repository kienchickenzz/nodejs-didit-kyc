import axios from 'axios'

const WORKFLOW_ID = 'cf4a6dad-6b54-423a-a07d-d2edf3f315ac'
const API_KEY = 'JMR85-V9N9ORSx7DPF6OKDcpKeqZmOXhO1hKirbwg7Q'
const DIDIT_API_URL = 'https://verification.didit.me/v2/session/'
const CALLBACK_URL = 'https://orbit-italiano-cod-usually.trycloudflare.com/callback/kyc'

const CLIENT_EMAIL = 'kienchickenz@gmail.com'
const CLIENT_PHONE = '+84563144642'

const requestBody = {
    workflow_id: WORKFLOW_ID,
    callback: CALLBACK_URL,
    language: 'vi',
    contact_details: {
        email: CLIENT_EMAIL,
        phone: CLIENT_PHONE,
        language: 'vi'
    },
};

async function createVerificationSession() {
    try {
        const response = await axios.post( DIDIT_API_URL, requestBody, {
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': API_KEY
            }   
        });

        console.log('Session created successfully:');
        console.log('Session ID:', response.data.session_id)
        console.log('Status:', response.data.status)
        console.log('Workflow id:', response.data.workflow_id)
        console.log('Verify URL:', response.data.url)
        console.log('Metadata:', response.data.metadata)
        console.log('Callback URL:', response.data.callback)
        
    } catch ( error ) {
        throw error
    }
}

const main = async () => {
    try {
        await createVerificationSession();
    } catch ( error ) {
        console.error( 'Error:', error );
    }
}

main()
