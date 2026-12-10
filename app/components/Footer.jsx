export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="foot-brand"><img src="/logo.jpg" alt="Spotless Spaces logo"/> Spotless Spaces</div>
            <p style={{maxWidth: '280px', fontSize: '.9rem'}}>Commercial and janitorial cleaning, plus residential service, in Montgomery County, Bucks County, and the Main Line, PA. Licensed and insured.</p>
          </div>
          <div>
            <h5>Services</h5>
            <ul>
              <li><a href="/commercial-cleaning">Commercial Cleaning</a></li>
              <li><a href="/office-cleaning">Office Cleaning</a></li>
              <li><a href="/medical-office-cleaning">Medical &amp; Dental Offices</a></li>
              <li><a href="/optometry-office-cleaning">Eye Care Offices</a></li>
              <li><a href="/gym-cleaning">Gyms &amp; Fitness Centers</a></li>
              <li><a href="/daycare-cleaning">Daycares</a></li>
              <li><a href="/car-dealership-cleaning">Car Dealerships</a></li>
              <li><a href="/warehouse-cleaning">Warehouses</a></li>
              <li><a href="/retail-cleaning">Retail Stores</a></li>
              <li><a href="/property-management-cleaning">Property Managers</a></li>
              <li><a href="/school-cleaning">Schools</a></li>
              <li><a href="/church-cleaning">Churches</a></li>
              <li><a href="/salon-spa-cleaning">Salons &amp; Spas</a></li>
              <li><a href="/veterinary-clinic-cleaning">Veterinary Clinics</a></li>
              <li><a href="/commercial-cleaning-checklist">Free Cleaning Checklist</a></li>
              <li><a href="/#residential">Residential Cleaning</a></li>
              <li><a href="/#walkthrough">Free Walkthrough</a></li>
              <li><a href="/#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li><a href="tel:+12676621878">267-662-1878</a></li>
              <li><a href="mailto:info@spotlessspaces-cleaning.com">info@spotlessspaces-cleaning.com</a></li>
              <li>North Wales, PA</li>
            </ul>
          </div>
          <div>
            <h5>Office Hours</h5>
            <ul>
              <li>Mon–Fri: 9am – 5pm</li>
              <li>Saturday: Closed</li>
              <li>Sunday: Closed</li>
              <li style={{marginTop: '8px'}}>Cleaning crews work evenings &amp; weekends on your schedule.</li>
            </ul>
          </div>
          <div>
            <h5>Service Areas</h5>
            <ul>
              <li><a href="/commercial-cleaning-north-wales-pa">North Wales</a></li>
              <li><a href="/commercial-cleaning-ambler-pa">Ambler</a></li>
              <li><a href="/commercial-cleaning-blue-bell-pa">Blue Bell</a></li>
              <li><a href="/commercial-cleaning-gwynedd-pa">Gwynedd / Gwynedd Valley</a></li>
              <li><a href="/commercial-cleaning-horsham-pa">Horsham</a></li>
              <li><a href="/commercial-cleaning-plymouth-meeting-pa">Plymouth Meeting</a></li>
              <li><a href="/commercial-cleaning-fort-washington-pa">Fort Washington</a></li>
              <li><a href="/commercial-cleaning-lansdale-pa">Lansdale</a></li>
              <li><a href="/commercial-cleaning-montgomeryville-pa">Montgomeryville</a></li>
              <li><a href="/commercial-cleaning-king-of-prussia-pa">King of Prussia</a></li>
              <li><a href="/commercial-cleaning-conshohocken-pa">Conshohocken</a></li>
              <li><a href="/commercial-cleaning-main-line-pa">The Main Line</a></li>
              <li>Montgomery County</li>
              <li><a href="/commercial-cleaning-bucks-county-pa">Bucks County &amp; Surrounding Areas</a></li>
              <li><a href="/service-areas">All service areas</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Spotless Spaces. All rights reserved.</span>
          <span>Licensed &amp; Insured</span>
        </div>
      </div>
      {/* Sticky call / walkthrough bar, shown on phones only (see globals.css). */}
      <div className="mobile-cta" aria-label="Contact Spotless Spaces">
        <a href="tel:+12676621878" className="mobile-cta-call" data-location="sticky_bar">Call</a>
        <a href="/#walkthrough" className="mobile-cta-book">Free Walkthrough</a>
      </div>
    </footer>
  );
}
