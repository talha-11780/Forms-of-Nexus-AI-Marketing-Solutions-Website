import './landing.css';
import slide1 from '../assets/images/slide1.png';
import slide2 from '../assets/images/slide2.png';
import slide3 from '../assets/images/slide3.png';
import card1 from '../assets/images/card1.png';
import service1 from '../assets/images/service1.png';
import { useEffect, useState } from 'react';
import { PublicServicesAxiosFunction } from '../Services/API';
import { Link } from 'react-router-dom';

const slides = [slide1, slide2, slide3];

const problems = [
  { title: 'Slow lead response = lost clients', text: "Your competitors reply instantly. You don't." },
  { title: 'Manual follow-ups = poor conversions', text: '80% of sales require 5+ follow-ups. Most businesses stop at 1.' },
  { title: 'No automation = wasted staff time', text: 'Your team spends hours on repetitive tasks instead of growth.' },
  { title: 'No systems = growth becomes chaotic', text: 'Scaling feels impossible without reliable processes.' },
  { title: 'Weak online presence = missed opportunities', text: "Leads are everywhere. You're not capturing them." },
];

function formatServicePrice(price) {
  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice)) {
    return null;
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(numericPrice);
}

export default function LandingPage() {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadServices() {
      try {
        const response = await PublicServicesAxiosFunction();
        const fetchedServices = response.data?.services;

        if (!Array.isArray(fetchedServices)) {
          throw new Error('The services API returned an unexpected response.');
        }

        if (isMounted) {
          setServices(fetchedServices);
          setErrorMessage('');
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(
            error.response?.data?.message ||
            error.message ||
            'Unable to load services.'
          );
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadServices();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="landing">
      {/* Carousel */}
      <div id="live-demo" className="carousel slide">
        <div className="carousel-indicators">
          {slides.map((_, i) => (
            <button key={i} type="button" data-bs-target="#live-demo" data-bs-slide-to={i}
              className={i === 0 ? 'active' : ''} aria-label={`Slide ${i + 1}`}></button>
          ))}
        </div>
        <div className="carousel-inner">
          {slides.map((src, i) => (
            <div key={i} className={`carousel-item ${i === 0 ? 'active' : ''}`}>
              <img src={src} className="d-block w-100" alt={`Slide ${i + 1}`} />
            </div>
          ))}
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#live-demo" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#live-demo" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>
            We Help Businesses Automate<br className="d-none d-lg-block" />
            Sales, Marketing &amp; Operations<br className="d-none d-lg-block" />
            Using AI
          </h1>
          <p>
            AI AutomationAgency.pk helps businesses in Pakistan, UAE, Saudi Arabia<br className="d-none d-lg-block" />
            and beyond automate lead generation, follow-ups, customer support, and<br className="d-none d-lg-block" />
            operations, so they grow faster with less effort.
          </p>
        </div>
      </section>

      {/* Buttons */}
      <div className="d-flex justify-content-center gap-4 pb-5">
        <Link className="btn btn-primary btn-lg" to="/book-call">Book free strategy call</Link>
        <Link className="btn btn-secondary btn-lg" to="/register">Get free AI Audit</Link>
      </div>

      {/* Dashboard card */}
      <div className="card text-bg-dark dash-card">
        <img src={card1} className="card-img" alt="Dashboard" />
      </div>

      {/* Pill 1 */}
      <div className="text-center mt-4 mb-2 pill-spaced">
        <span className="badge rounded-pill text-bg-info op-badge">* OPERATIONAL EFFICIENCY</span>
      </div>

      {/* Text 2 */}
      <section className="hero hero-tight">
        <div className="container">
          <h1>
            Stop Losing Leads &amp; Revenue To<br className="d-none d-lg-block" />
            Manual Processes
          </h1>
          <p>We built AI powered system that fix this</p>
        </div>
      </section>

      {/* Problem cards */}
      <div className="container my-5">
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {problems.map((p) => (
            <div className="col" key={p.title}>
              <div className="card h-100 info-card">
                <div className="card-body">
                  <h4 className="card-title">{p.title}</h4>
                  <p className="card-text">{p.text}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="col">
            <div className="card h-100 info-card">
              <div className="card-body">
                <h3 className="card-title">We turn chaos into automated revenue machines.</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pill 2 */}
      <div className="text-center mt-4 mb-2 pill-spaced">
        <span className="badge rounded-pill text-bg-info op-badge">* WHAT WE DO</span>
      </div>

      {/* Text 3 */}
      <section className="hero hero-tight">
        <div className="container">
          <h1>
            Our Professional<br className="d-none d-lg-block" />
            AI Automation Services
          </h1>
          <p>We design and deploy custom AI ecosystems that handle your repetitive tasks, nurture leads, and scale your business operations 24/7 without human intervention.</p>
        </div>
      </section>

      {/* Service cards */}
      <div className="container my-5" id="services">
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {isLoading && (
            <div className="col-12">
              <p className="text-center" role="status">Loading services...</p>
            </div>
          )}
          {errorMessage && (
            <div className="col-12">
              <p className="text-center text-danger" role="alert">
                Could not load services: {errorMessage}
              </p>
            </div>
          )}
          {!isLoading && !errorMessage && services.length === 0 && (
            <div className="col-12">
              <p className="text-center text-white-50">No services are available.</p>
            </div>
          )}
          {!isLoading && !errorMessage && services.map((service, index) => (
            <div className="col" id={`service-${service.category}`} key={service._id ?? service.id ?? service.category ?? index}>
              <div className="card h-100">
                <img src={service.imageUrl || service1} className="card-img-top" alt={service.serviceName} />
                <div className="card-body">
                  <h4 className="card-title">{service.serviceName}</h4>
                  <p className="card-text">{service.serviceDescription}</p>
                  {formatServicePrice(service.price) && (
                    <p className="card-text mb-0">
                      {formatServicePrice(service.price)}
                    </p>
                  )}
                </div>
                <div className="card-footer">
                  <button type="button" className="btn btn-primary w-100">
                    Learn more &rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-dark">
        <div className="container py-4">
          <ul className="nav justify-content-center border-bottom border-secondary pb-3 mb-3">
            <li className="nav-item"><Link to="/" className="nav-link px-3 text-white-50">Home</Link></li>
            <li className="nav-item"><a href="#services" className="nav-link px-3 text-white-50">Services</a></li>
            <li className="nav-item"><a href="#live-demo" className="nav-link px-3 text-white-50">Live Demo</a></li>
            <li className="nav-item"><Link to="/contact" className="nav-link px-3 text-white-50">Contact</Link></li>
          </ul>
          <p className="text-center text-white-50 mb-0">&copy; 2026 Nexus AI Marketing Solutions</p>
        </div>
      </footer>
    </div>
  );
}