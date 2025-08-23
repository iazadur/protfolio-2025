// Test script for contact form submission
// Run with: node scripts/test-contact-form.js

const testContactForm = async () => {
    try {
        console.log('🧪 Testing Contact Form Submission...')

        const testData = {
            name: 'Test User',
            email: 'test@example.com',
            subject: 'Test Message',
            message: 'This is a test message to verify the contact form is working correctly.'
        }

        const response = await fetch('http://localhost:3000/api/contact/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(testData)
        })

        const result = await response.json()

        if (response.ok) {
            console.log('✅ Contact form submission successful!')
            console.log('📧 Response:', result)
        } else {
            console.log('❌ Contact form submission failed!')
            console.log('🚨 Error:', result)
        }

        // Test contact API GET
        console.log('\n🔍 Testing Contact API GET...')
        const contactResponse = await fetch('http://localhost:3000/api/contact')
        const contactData = await contactResponse.json()

        if (contactResponse.ok) {
            console.log('✅ Contact API GET successful!')
            console.log('📋 Contact data:', contactData)
        } else {
            console.log('❌ Contact API GET failed!')
            console.log('🚨 Error:', contactData)
        }

    } catch (error) {
        console.error('💥 Test failed with error:', error)
    }
}

// Run the test
testContactForm()
