import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/About.css";

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="about-landing">
  
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <div className="container py-5">
        <section className="hero-section text-center mb-5 animate-fade-in">
          <h1 className="display-3 fw-bold text-white mb-3">
            Manage your crew <br />
            <span className="text-gradient">without the chaos.</span>
          </h1>
          <p className="lead text-light-50 mx-auto" style={{ maxWidth: "700px" }}>
            CrewBoard is the all-in-one workforce operating system. From attendance 
            to automated payroll, we provide the tools to scale your culture 
            and your company simultaneously.
          </p>
          <div className="mt-4">
            <button className="btn-premium-primary me-3" onClick={() => navigate("/signup")}>
              Start for Free
            </button>
            <button className="btn-premium-outline" onClick={() => navigate("/login")}>
              Live Demo
            </button>
          </div>
        </section>

        <div className="row g-4 mb-5">
          <div className="col-lg-4 col-md-6">
            <div className="feature-card-premium">
              <div className="feature-icon">📊</div>
              <h4>Real-time Analytics</h4>
              <p>Instant insights into workforce distribution and daily presence at a glance.</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="feature-card-premium">
              <div className="feature-icon">🛡️</div>
              <h4>Bank-grade Security</h4>
              <p>Your data is shielded with JWT encryption and strict role-based access protocols.</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="feature-card-premium">
              <div className="feature-icon">⚡</div>
              <h4>Seamless Leaves</h4>
              <p>One-click leave applications and automated approval workflows for admins.</p>
            </div>
          </div>
        </div>

        <section className="how-it-works glass-panel-large p-5 mb-5">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="text-white fw-bold mb-4">Why Organizations <br/>Choose CrewBoard</h2>
              <div className="step-item d-flex mb-4">
                <div className="step-num">01</div>
                <div>
                  <h5 className="text-white">Centralized Directory</h5>
                  <p className="text-light-50">Eliminate spreadsheets. Store every employee detail in a single, searchable glass-morphic interface.</p>
                </div>
              </div>
              <div className="step-item d-flex mb-4">
                <div className="step-num">02</div>
                <div>
                  <h5 className="text-white">Smart Attendance</h5>
                  <p className="text-light-50">Track daily logins and presence automatically with built-in summary reports.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 text-center animate-float">
  <img 
    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
    alt="Analytics Dashboard" 
    className="img-fluid rounded-4 shadow-lg border-glass-image"
    style={{ 
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' 
    }}
  />
</div>
          </div>
        </section>

      
        <div className="final-cta text-center py-5">
          <h2 className="text-white mb-4">Ready to empower your team?</h2>
          <button className="btn-premium-primary px-5" onClick={() => navigate("/signup")}>
            Join CrewBoard Today
          </button>
        </div>
      </div>
    </div>
  );
}