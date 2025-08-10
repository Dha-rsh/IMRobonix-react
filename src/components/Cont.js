import React, { useState } from "react";
import "./Cont.css"; // Import the CSS for styling

const Cont = () => {
  const [formData, setFormData] = useState({
    'Name': '',
    'Mobile No': '',
    'LinkedIn Id': '',
    'Email Id': '',
    'Queries': ''
  });

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "cb910a76-7e71-4fb2-bb89-272f7d4f3649");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert('Your message has been sent successfully!');
      setFormData({
        'Name': '',
        'Mobile No': '',
        'LinkedIn Id': '',
        'Email Id': '',
        'Queries': ''
      });
    } else {
      alert('Something went wrong. Please try again!');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (

    <div className="conttt">
    <div className="contact-container">
      {/* Left side - Content */}
      <div className="contact-left">
        <h1>Get In Touch With Us</h1>
        <p>
          We value your feedback and inquiries. Whether you're looking for
          product information, support, or partnership opportunities, our team
          is here to help. Reach out to us via phone, email, or by visiting our
          office. We also encourage you to follow us on social media for the
          latest updates and developments.
        </p>
        <div className="ssocial-icons">
          <a href="https://www.instagram.com/_imrobonix_/" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="https://www.linkedin.com/company/imrobonix/mycompany/" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="https://x.com/imrobonix" target="_blank" rel="noopener noreferrer">
            {/* <i className="fab fa-twitter"></i> */}
            <i className="fab fa-x-twitter"></i>
            {/* <FontAwesomeIcon icon="fa-brands fa-x-twitter" /> */}
          </a>
        </div>
      </div>

      {/* Right side - Contact Form */}
      <div className="contact-right">
        <form onSubmit={onSubmit}>
          <div className="input-box">
            <input
              type="text"
              className="field"
              placeholder="Name"
              name="Name"
              value={formData['Name']}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="text"
              className="field"
              placeholder="Phone Number"
              name="Mobile No"
              value={formData['Mobile No']}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="text"
              className="field"
              placeholder="LinkedIn Id"
              name="LinkedIn Id"
              value={formData['LinkedIn Id']}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="email"
              className="field"
              placeholder="Email Address"
              name="Email Id"
              value={formData['Email Id']}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <textarea
              className="fieldmess"
              name="Queries"
              placeholder="Message"
              value={formData['Queries']}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">Send</button>
        </form>
      </div>
    </div>
    </div>
  );
};

export default Cont;
