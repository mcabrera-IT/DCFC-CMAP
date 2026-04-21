import React from 'react';
import mockup from '../assets/mockup.png';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <h1 className="hero-title">
          <div className="headline-sub highlight" style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.2rem' }}>EXPLORE ENDLESS POSSIBILITIES</div>
          <div className="headline-main" style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>WITH DISCOVERY</div>
        </h1>
        <div className="hero-subtitle-banner" style={{ background: '#FF1616', color: '#FFF', padding: '6px 20px', display: 'inline-block', fontWeight: 500, margin: '10px auto 20px', fontSize: '0.9rem' }}>
          Your Trusted Financing Partner for Businesses Nationwide
        </div>


      </div>
    </section>
  );
}
