import React, { StrictMode } from 'react';

export default function Feedback() {
  return (
    <StrictMode>
      <section className="Feedback" id="Feedback">
        <h2>Feedback</h2>
        <div className="Feedback-info">
          <form>
            <input type="text" placeholder="Name" />
            <input type="tel" placeholder="Phone Number" />
            <input type="email" placeholder="Email" />
            <textarea className="feedback" placeholder="Message"></textarea>
            <button type="submit" className="send-btn">SEND</button>
          </form>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d303783.94037342066!2d-3.8196197258759537!3d40.437869812742565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd422997800a3c01%3A0x402fcd68f70b070!2sMadrid%2C%20Spain!5e0!3m2!1sen!2seg!4v1721409553141!5m2!1sen!2seg"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map"
          ></iframe>
        </div>
      </section>
    </StrictMode>
  );
}
