const {BrevoClient} = require('@getbrevo/brevo')

const client = new BrevoClient({
    apiKey:process.env.BREVO_API_KEY
})

const sendEmail = async ()=> {
try {
        const response = await client.transactionalEmails.sendTransacEmail({
         sender:{
        name:'Facebook Clone',
        email:process.env.BREVO_EMAIL
    },
    subject:content.name,
    htmlContent:content.htmlContent,
    to:[{                                                                                   
        name:content.name,
        email:content.email
    }]
   })
   console.log('Email sent successfully: ', response.messageId)
} catch (err) {
    console.log('Failed to send mail: ', err.message)
}
}