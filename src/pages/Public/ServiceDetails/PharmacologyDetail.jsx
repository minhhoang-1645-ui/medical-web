import React from 'react';
import './ServiceDetail.scss';
import { FaSearch } from 'react-icons/fa';
import { Link } from 'react-router';

export const PharmacologyDetail = () => {
  return (
    <div className="service-detail-container">
      <div className="service-detail-header">
        <h1>Pharmacology</h1>
        <div className="service-detail-breadcrumb"><Link to="/services" className="home-link">Home</Link> &gt; Service Single</div>
      </div>
      <div className="service-detail-main">
        <div className="service-detail-content">
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="Pharmacology" className="service-detail-img" />
          <h2>Pharmacology</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Metus dis posuere amet tincidunt commodo, velit. Ipsum, nibh pellentesque platea condimentum cursus velit dui massa volutpat odio facilisis purus sit elementum hac, sed velit dictum quam, id risus pharetra, et, rhoncus, nec ullamcorper tincidunt id quis duis sollicitudin diam, elit sit sit. Risus sit in in bibendum facilisi est sed. Liti cursus amet ultricies amet risus bibendum. Pretium et eget eget tortor, commodo enim.</p>
          <p>Hac nibh fermentum nullam platea condimentum cursus velit dui. Massa volutpat odio facilisis purus sit elementum hac, sed velit dictum quam, id risus pharetra, et, rhoncus, nec ullamcorper tincidunt id quis duis sollicitudin diam, elit sit sit.</p>
          <div className="service-detail-gallery">
            <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2" alt="Pharma 1" />
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="Pharma 2" />
          </div>
          <h3>Our Capabilities</h3>
          <ul>
            <li>Non sed velit dictum quam id risus pharetra est.</li>
            <li>Id risus pharetra est, ac rhoncus, nec ullamcorper tincidunt.</li>
            <li>Hac nibh fermentum nullam platea condimentum cursus.</li>
            <li>Massa volutpat odio facilisis purus sit elementum.</li>
            <li>Elit curabitur amet risus bibendum.</li>
          </ul>

          <h3>Our approach</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat suspendisse aenean tellus quam morbi risus. Sit volutpat vitae morbi sed urna sed purus. Orci facilisi est sed pellentesque. Risus id sed tortor scelerisque. Vestibulum elit blandit scelerisque hendrerit id morbi non velit. Fermentum eros, porttitor fusce auctor vitae id. Phasellus scelerisque nibh eleifend eu enim mauris purus. Rutrum vel sem adipiscing nisi vulputate molestie scelerisque molestie ultrices. Eu, fusce vulputate diam interdum morbi ac a.</p>

          <h3>Related Service</h3>
          <div className="service-cards related-service-cards">
            <div className="service-card">
              <div className="service-icon">
                <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#12B2FF"/><path d="M20 28c-2.5 0-3-2-3-4s.5-4 3-4 3 2 3 4-.5 4-3 4Zm0-8c-2.5 0-4-1.5-4-4s1.5-4 4-4 4 1.5 4 4-1.5 4-4 4Z" fill="#fff"/></svg>
              </div>
              <h3 className="service-card-title">Dental Care</h3>
              <p className="service-card-desc">We have more doctor for your dental illness. We are here for your better treatment</p>
              <a href="/services/dental-care" className="service-arrow">
                <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#12B2FF"/><path d="M12 16h8m0 0-3-3m3 3-3 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#12B2FF"/><path d="M28 18H12v2h16v-2Zm-8 8c-2.5 0-4-1.5-4-4h8c0 2.5-1.5 4-4 4Zm0-8c-2.5 0-4-1.5-4-4s1.5-4 4-4 4 1.5 4 4-1.5 4-4 4Z" fill="#fff"/></svg>
              </div>
              <h3 className="service-card-title">Pharmacology</h3>
              <p className="service-card-desc">We have more doctor for your dental illness. We are here for your better treatment</p>
              <a href="/services/pharmacology" className="service-arrow">
                <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#12B2FF"/><path d="M12 16h8m0 0-3-3m3 3-3 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#12B2FF"/><path d="M28 20c0 4-4 8-8 8s-8-4-8-8 4-8 8-8 8 4 8 8Zm-8 4c-2.5 0-4-1.5-4-4s1.5-4 4-4 4 1.5 4 4-1.5 4-4 4Z" fill="#fff"/></svg>
              </div>
              <h3 className="service-card-title">Orthopedic</h3>
              <p className="service-card-desc">We have more doctor for your dental illness. We are here for your better treatment</p>
              <a href="/services/orthopedic" className="service-arrow">
                <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#12B2FF"/><path d="M12 16h8m0 0-3-3m3 3-3 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            </div>
          </div>

          <div className="appointment-form-section">
            <h3>Make An Appointment</h3>
            <p>Get in touch with us to see how we can help you with your Problems.</p>
            <form className="appointment-form">
              <div className="form-row">
                <input type="text" placeholder="Name" />
                <input type="email" placeholder="Email" />
              </div>
              <div className="form-row">
                <select>
                  <option>Department</option>
                  <option>Dental Care</option>
                  <option>Pharmacology</option>
                  <option>Orthopedic</option>
                </select>
                <select>
                  <option>Choose Doctor</option>
                  <option>Dr. Smith</option>
                  <option>Dr. Jane</option>
                  <option>Dr. John</option>
                </select>
              </div>
              <textarea placeholder="Message..."></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>
        <aside className="service-detail-sidebar">
          <div className="sidebar-section">
            <div className="sidebar-search-wrapper">
              <input type="text" className="sidebar-search" placeholder="Search..." />
              <FaSearch className="sidebar-search-icon" />
            </div>
            <h4>Services</h4>
            <ul>
              <li><Link to="/services/dental-care">Dental Care <span className="service-count">2</span></Link></li>
              <li><Link to="/services/orthopedic">Orthopedic <span className="service-count">5</span></Link></li>
              <li className="active"><Link to="/services/pharmacology">Pharmacology <span className="service-count">3</span></Link></li>
              <li><Link to="/services/genealogy">Genealogy <span className="service-count">7</span></Link></li>
              <li><Link to="/services/rehabilitation">Rehabilitation <span className="service-count">8</span></Link></li>
              <li><Link to="/services/heart-surgery">Heart Surgery <span className="service-count">4</span></Link></li>
            </ul>
          </div>
          <div className="sidebar-section">
            <h4>Newsletter</h4>
            <div className="sidebar-note">Join 20,000 Subscribers!</div>
            <input type="email" placeholder="Email Address" />
            <button>Sign Up</button>
            <div className="sidebar-note">By signing up you agree to our Privacy Policy</div>
          </div>
          <div className="sidebar-section">
            <h4>Instagram</h4>
            <div className="sidebar-instagram">
              <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2" alt="insta1" />
              <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="insta2" />
              <img src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca" alt="insta3" />
              <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308" alt="insta4" />
              <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308" alt="insta5" />
              <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2" alt="insta6" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}; 