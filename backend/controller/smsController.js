import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const africastalking = require('africastalking');

const Sms = () => {
    const credentials = {
        apiKey: process.env.AFRICA_API_KEY,
        username: process.env.AFRICA_USERNAME
    }
    const africastalkingClient = africastalking(credentials);

    return africastalkingClient.SMS;


}

export const sendSms = async (req, res) => {
    const {phoneNumber, message} = req.body;

    try {
        if (!phoneNumber || !message) {
            return res.status(400).json({ message: 'phone number and message are required' })
        }

        const formattedPhone = phoneNumber.startsWith('+') 
            ? phoneNumber 
            : `+${phoneNumber}`;

        const sms = Sms();
        const options = {
            to: formattedPhone,
            message: message
        }
        const response = await sms.send(options);
        console.log(`SMS API response:`, response);
        res.json({ message: 'sms sent successfully', data: response })



    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'failed to send sms', error: error.message })
    }
}