import React from 'react';

const Footer = () => {
    return (
        <div className='max-w-[1400px] mx-auto m-6'>
            <footer class="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
                <nav className='w-[400px]'>
    <h6 class="footer-title">Cs Ticket System</h6>
   <p>A Customer Support Zone Ticket is a structured record used by support teams to track and manage customer issues, requests, or feedback. Each ticket typically includes important details such as the ticket ID, title, description of the problem, customer name, priority level, status, and creation date.</p>
  </nav>
  <nav>
    <h6 class="footer-title">Company</h6>
    <a class="link link-hover">About Us</a>
    <a class="link link-hover">Our Mission</a>
    <a class="link link-hover">Contact Saled</a>
    
  </nav>
  <nav>
    <h6 class="footer-title">Services</h6>
    <a class="link link-hover">Products & Services</a>
    <a class="link link-hover">Customer Stories</a>
    <a class="link link-hover">Download Apps</a>
    
  </nav>
  <nav>
    <h6 class="footer-title">Information</h6>
    <a class="link link-hover">Privacy Policy</a>
    <a class="link link-hover">Terms & Conditions</a>
    <a class="link link-hover">Join Us</a>
  </nav>
       
</footer>
<div className='p-5 text-center bg-black text-white'>&copy; 2025 CS — Ticket System. All rights reserved.
       </div>
        </div>
    );
};

export default Footer;