import PageWrapper from './PageWrapper.js';
import Cont from './Cont.js';
// import Tact from './Tact.js';

function ContactForm() {
    return (
        <PageWrapper 
            title="Contact Us" 
            subtitle="Get in touch with our team for any inquiries, support, or partnership opportunities."
        >
            <div className="content-grid">
                <div className="content-card">
                    <h3><i className="fas fa-map-marker-alt"></i> Our Office</h3>
                    <p>Anna University, Sir C V Raman Science Block 3rd, Campus, Kotturpuram, Chennai, Tamil Nadu 600025.</p>
                </div>
                
                <div className="content-card">
                    <h3><i className="fas fa-phone"></i> Phone Numbers</h3>
                    <p>+91 72000 61904</p>
                    <p>+91 93449 84440</p>
                </div>
                
                <div className="content-card">
                    <h3><i className="fas fa-envelope"></i> Email Addresses</h3>
                    <p>info@imrobonix.com</p>
                    <p>admin@imrobonix.com</p>
                </div>
            </div>
            
            <Cont />
            
            <div style={{ marginTop: '3rem' }}>
                <h2 className="gradient-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>Find Us on the Map</h2>
                <div style={{ 
                    borderRadius: '16px', 
                    overflow: 'hidden', 
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    <iframe
                        title="GoogleMap"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.337443135955!2d80.23541629999998!3d13.01417040000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52679f6aaaaaab%3A0x39c1ce8be59987d!2siTamilnadu%20Technology%20(iTNT)%20Hub%20-Chennai%2C%20Tamil%20Nadu%2C%20India!5e0!3m2!1sen!2sin!4v1718785304836!5m2!1sen!2sin"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </PageWrapper>
    );
}
export default ContactForm;
