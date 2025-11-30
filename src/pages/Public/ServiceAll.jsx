import React from 'react';
import { Link } from 'react-router';
import './Service.scss';

const allServices = [
  {
    title: 'Dental Care',
    description: 'We have more doctor for your dental illness. We are here for your better treatment',
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#12B2FF"/><path d="M20 28c-2.5 0-3-2-3-4s.5-4 3-4 3 2 3 4-.5 4-3 4Zm0-8c-2.5 0-4-1.5-4-4s1.5-4 4-4 4 1.5 4 4-1.5 4-4 4Z" fill="#fff"/></svg>
    ),
    link: '/services/dental-care',
  },
  {
    title: 'Pharmacology',
    description: 'We have more doctor for your dental illness. We are here for your better treatment',
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#12B2FF"/><path d="M28 18H12v2h16v-2Zm-8 8c-2.5 0-4-1.5-4-4h8c0 2.5-1.5 4-4 4Zm0-8c-2.5 0-4-1.5-4-4s1.5-4 4-4 4 1.5 4 4-1.5 4-4 4Z" fill="#fff"/></svg>
    ),
    link: '/services/pharmacology',
  },
  {
    title: 'Orthopedic',
    description: 'We have more doctor for your dental illness. We are here for your better treatment',
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#12B2FF"/><path d="M28 20c0 4-4 8-8 8s-8-4-8-8 4-8 8-8 8 4 8 8Zm-8 4c-2.5 0-4-1.5-4-4s1.5-4 4-4 4 1.5 4 4-1.5 4-4 4Z" fill="#fff"/></svg>
    ),
    link: '/services/orthopedic',
  },
  {
    title: 'Gynecological',
    description: 'We have more doctor for your dental illness. We are here for your better treatment',
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#12B2FF"/><path d="M20 20c2-2 6-2 6 2s-4 4-6 2-6-2-6-2 4-4 6-2Z" fill="#fff"/></svg>
    ),
    link: '/services/gynecological',
  },
  {
    title: 'Rehabilitation',
    description: 'We have more doctor for your dental illness. We are here for your better treatment',
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#12B2FF"/><path d="M20 28c-2.5 0-3-2-3-4s.5-4 3-4 3 2 3 4-.5 4-3 4Z" fill="#fff"/></svg>
    ),
    link: '/services/rehabilitation',
  },
  {
    title: 'Heart Surgery',
    description: 'We have more doctor for your dental illness. We are here for your better treatment',
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#12B2FF"/><path d="M20 20c2-2 6-2 6 2s-4 4-6 2-6-2-6-2 4-4 6-2Z" fill="#fff"/></svg>
    ),
    link: '/services/heart-surgery',
  },
];

const ServiceAll = () => {
  return (
    <div className="service-all-page">
      <div className="service-detail-header">
        <h1>Service</h1>
        <div className="service-detail-breadcrumb">Home &gt; Service</div>
      </div>
      <div className="service-all-content">
        <div className="service-all-cards">
          {allServices.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon in-frame">{service.icon}</div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.description}</p>
              <Link to={service.link} className="service-arrow">
                <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#12B2FF"/><path d="M12 16h8m0 0-3-3m3 3-3 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceAll; 