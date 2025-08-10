import React from 'react';
import './Tacts.css';
import { useState } from 'react';

const Tact =() => {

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
       
        // formData.append("access_key", "695858a4-7825-4404-ac5b-30df7df835f0");
        
        // formData.append("access_key", "2e452576-6ba3-4ed7-b7f9-c45d9c7e0aeb");
    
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
          console.log("Success", res);
          alert('Your message has been sent successfully!');
          setFormData({
            'Name': '',
            
            'Mobile No': '',
            'LinkedIn Id': '',
            'Email Id': '',
            'Queries': ''
        });
        }
        else {
        alert('Your message has been sent successfully!');
        }
    };
        const handleChange = (e) => {
            setFormData({
                ...formData,
                [e.target.name]: e.target.value
            });
        };
    










    return (
        
            
       
        
        <section className="tact">
            <form onSubmit={onSubmit}> 
            {/* <form action="https://formspree.io/f/xzbwopyg" method="post"> */}
                <h2> </h2>
                <div className="input-box">
                    { /*<label>First Name</label>*/ }
                    <input type="text" className='field' placeholder='Name' name='Name'  value={formData['Name']} onChange={handleChange}  required />

                </div>
                
                <div className="input-box">
                    {/*<label>Mobile No</label>*/}
                    <input type="text" className='field' placeholder="Phone Number" name='Mobile No' value={formData['Mobile No']}  onChange={handleChange}  required />
                    
                </div>
                <div className="input-box">
                    {/*<label>LinkedIn Id</label>*/}
                    <input type="text" className='field' placeholder="LinkedIn Id" name='LinkedIn Id' value={formData['LinkedIn Id']}  onChange={handleChange}  required />
                    
                </div>
                <div className="input-box">
                    {/*<label>Email Id</label>*/}
                    <input type="email" className='field' placeholder="Email Address"  name='Email Id' value={formData['Email Id']}  onChange={handleChange}  required />
                </div>    
                
                <div className="input-box">
                    {/*<label>Queries</label>*/}
                    
                    <textarea type="area" name="Queries" id="" className="fieldmess" placeholder="Message" value={formData['Queries']}  onChange={handleChange}  required ></textarea>
                </div>
                <button type="submit">Send</button>
            </form>
            
        </section>
    )
}
export default Tact;