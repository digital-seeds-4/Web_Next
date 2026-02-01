'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import './ISMShowcase.css';

interface Metric {
  number: string;
  label: string;
  icon: string;
}

interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
}

const ISMShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'parcours' | 'portfolio' | 'projet' | 'hackathon'>('home');
  const [selectedParcours, setSelectedParcours] = useState<number | null>(null);

  const metrics: Metric[] = [
    {
      number: '500+',
      label: 'Innovateurs accompagnés',
      icon: '🚀',
    },
    {
      number: '92%',
      label: 'Taux de réussite',
      icon: '📈',
    },
    {
      number: '78',
      label: 'Startups actives',
      icon: '⭐',
    },
    {
      number: '25M€',
      label: 'Levés depuis 2020',
      icon: '💎',
    },
  ];

  const features: Feature[] = [
    {
      id: 1,
      icon: '🎯',
      title: 'Validation Rapide',
      description: 'Testez votre concept en 6 phases structurées avec feedback en temps réel',
    },
    {
      id: 2,
      icon: '👥',
      title: 'Réseau Premium',
      description: 'Connectez-vous avec des mentors, investisseurs et entrepreneurs de haut calibre',
    },
    {
      id: 3,
      icon: '💰',
      title: 'Financement Direct',
      description: 'Accès à notre fonds de seed et partenaires financiers référencés',
    },
    {
      id: 4,
      icon: '🛠️',
      title: 'Outils Propriétaires',
      description: 'Utilisez nos frameworks exclusifs pour structurer votre développement',
    },
  ];

  const parcours = [
    {
      id: 1,
      name: 'Ascent',
      duration: '16 weeks',
      level: 'Débutants',
      description: 'Pour les idées pré-validées',
      perks: ['Mentor assigné', '12h/semaine support', 'Accès communauté', 'Pitch event inclus'],
      icon: '🌱',
    },
    {
      id: 2,
      name: 'Summit',
      duration: '12 weeks',
      level: 'Intermédiaire',
      description: 'Pour les PMV validés',
      perks: ['Mentor + Coach', '20h/semaine support', 'Investisseur matching', 'Demo day'],
      icon: '⚡',
      featured: true,
    },
    {
      id: 3,
      name: 'Apex',
      duration: '8 weeks',
      level: 'Avancé',
      description: 'Pour les startups scaling',
      perks: ['C-Suite mentoring', '40h/semaine', 'Funding negotiation', 'Equity free'],
      icon: '🔥',
    },
  ];

  const portfolio = [
    {
      id: 1,
      name: 'DataFlow',
      tagline: 'Data intelligence platform',
      category: 'B2B SaaS',
      status: 'Series A',
      gradient: 'gradient-1',
    },
    {
      id: 2,
      name: 'EcoTrack',
      tagline: 'Carbon footprint management',
      category: 'ClimateT',
      status: 'Scaling',
      gradient: 'gradient-2',
    },
    {
      id: 3,
      name: 'MindFlow',
      tagline: 'AI wellness coaching',
      category: 'HealthTech',
      status: 'Growth',
      gradient: 'gradient-3',
    },
    {
      id: 4,
      name: 'ChainSecure',
      tagline: 'Blockchain security suite',
      category: 'Web3',
      status: 'Seed',
      gradient: 'gradient-4',
    },
    {
      id: 5,
      name: 'SkillMatch',
      tagline: 'Talent-job matching AI',
      category: 'HR Tech',
      status: 'Growth',
      gradient: 'gradient-5',
    },
    {
      id: 6,
      name: 'NutrAI',
      tagline: 'Personalized nutrition AI',
      category: 'FoodTech',
      status: 'Scaling',
      gradient: 'gradient-6',
    },
  ];

  return (
    <div className="showcase">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <Link href="/">
            <div className="logo">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/b/b5/LOGO-ISM-SENEGAL-WIKI.jpg" 
                alt="ISM Logo"
                className="logo-image"
              />
            </div>
          </Link>
          
          <nav className="nav">
            <button 
              className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              Accueil
            </button>
            <button 
              className={`nav-link ${activeTab === 'parcours' ? 'active' : ''}`}
              onClick={() => setActiveTab('parcours')}
            >
              Parcours
            </button>
            <button 
              className={`nav-link ${activeTab === 'portfolio' ? 'active' : ''}`}
              onClick={() => setActiveTab('portfolio')}
            >
              Portfolio
            </button>
            <button 
              className={`nav-link ${activeTab === 'projet' ? 'active' : ''}`}
              onClick={() => setActiveTab('projet')}
            >
              Projets
            </button>
            <button 
              className={`nav-link ${activeTab === 'hackathon' ? 'active' : ''}`}
              onClick={() => setActiveTab('hackathon')}
            >
              Hackathons
            </button>
            <a href="#" className="nav-link">Blog</a>
            <a href="#" className="nav-link">Contact</a>
          </nav>

          <div className="header-actions">
            <button className="btn-ghost">Se connecter</button>
            <Link href="/jeu">
              <button className="btn-primary">Commencer</button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">Build your future</div>
          <h1 className="hero-title">
            Transformez votre vision<br />en impact durable
          </h1>
          <p className="hero-subtitle">
            Notre programme d'incubation vous donne les outils, le réseau et le financement<br />
            pour scaler votre innovation de 0 à 100
          </p>
          
          <div className="hero-cta">
            <Link href="/jeu">
              <button className="btn-primary btn-lg">Démarrer gratuitement</button>
            </Link>
            <button className="btn-outline btn-lg">En savoir plus</button>
          </div>

          <div className="hero-metrics">
            {metrics.map((metric, idx) => (
              <div key={idx} className="hero-metric">
                <div className="metric-number">{metric.number}</div>
                <div className="metric-label">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="cube"></div>
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="section-container">
          <h2 className="section-title">Pourquoi ISM ?</h2>
          <div className="features-grid">
            {features.map((feature) => (
              <div key={feature.id} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parcours Section */}
      {activeTab === 'parcours' && (
        <section className="parcours">
          <div className="section-container">
            <h2 className="section-title">Choisissez votre chemin</h2>
            <p className="section-subtitle">
              Trois parcours adaptés à votre maturité entrepreneuriale
            </p>
            
            <div className="parcours-grid">
              {parcours.map((p) => (
                <div 
                  key={p.id} 
                  className={`parcours-card ${p.featured ? 'featured' : ''}`}
                  onClick={() => setSelectedParcours(selectedParcours === p.id ? null : p.id)}
                >
                  <div className="parcours-header">
                    <span className="parcours-icon">{p.icon}</span>
                    <h3 className="parcours-name">{p.name}</h3>
                  </div>
                  
                  <div className="parcours-meta">
                    <span className="parcours-level">{p.level}</span>
                    <span className="parcours-duration">{p.duration}</span>
                  </div>
                  
                  <p className="parcours-description">{p.description}</p>
                  
                  {selectedParcours === p.id && (
                    <div className="parcours-perks">
                      {p.perks.map((perk, idx) => (
                        <div key={idx} className="perk">✓ {perk}</div>
                      ))}
                      <Link href="/jeu">
                        <button className="btn-primary btn-full">Postuler maintenant</button>
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Portfolio/Projets Section */}
      {(activeTab === 'portfolio' || activeTab === 'projet') && (
        <section className="portfolio">
          <div className="section-container">
            <h2 className="section-title">Nos Innovations</h2>
            <p className="section-subtitle">
              Découvrez les startups qui transforment leurs industries
            </p>
            
            <div className="portfolio-grid">
              {portfolio.map((project) => (
                <div key={project.id} className={`portfolio-card ${project.gradient}`}>
                  <div className="portfolio-header">
                    <h3 className="portfolio-name">{project.name}</h3>
                    <span className={`portfolio-status status-${project.status.toLowerCase().replace(' ', '')}`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="portfolio-tagline">{project.tagline}</p>
                  <span className="portfolio-category">{project.category}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hackathons Section */}
      {(activeTab === 'home' || activeTab === 'hackathon') && (
        <section className="hackathons">
          <div className="section-container">
            <h2 className="section-title">Nos Hackathons</h2>
            <p className="section-subtitle">
              Des événements pour tester, apprendre et vous connecter
            </p>
            
            <div className="hackathons-grid">
              <div className="hackathon-card">
                <div className="hackathon-header">
                  <span className="hackathon-badge">À venir</span>
                  <span className="hackathon-date">15-17 Mars</span>
                </div>
                <h3 className="hackathon-title">🚀 Innovation Sprint</h3>
                <p className="hackathon-description">Créez un prototype de starttech en 48h avec des mentors experts</p>
                <div className="hackathon-meta">
                  <span className="meta-item">👥 150+ participants</span>
                  <span className="meta-item">💰 50k€ en prizes</span>
                </div>
                <button className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>Rejoindre</button>
              </div>

              <div className="hackathon-card">
                <div className="hackathon-header">
                  <span className="hackathon-badge archived">Passé</span>
                  <span className="hackathon-date">8-10 Février</span>
                </div>
                <h3 className="hackathon-title">🌍 Green Tech Challenge</h3>
                <p className="hackathon-description">Hackathon autour des solutions durables et écologiques</p>
                <div className="hackathon-meta">
                  <span className="meta-item">👥 120 participants</span>
                  <span className="meta-item">🏆 12 gagnants</span>
                </div>
                <button className="btn-outline" style={{ width: '100%', marginTop: '16px' }}>Voir résultats</button>
              </div>

              <div className="hackathon-card">
                <div className="hackathon-header">
                  <span className="hackathon-badge">À venir</span>
                  <span className="hackathon-date">April 5-7</span>
                </div>
                <h3 className="hackathon-title">💻 AI & Web3 Hackathon</h3>
                <p className="hackathon-description">Fusion de l'IA et Web3 pour créer les apps décentralisées de demain</p>
                <div className="hackathon-meta">
                  <span className="meta-item">👥 200+ participants</span>
                  <span className="meta-item">💰 75k€ en prizes</span>
                </div>
                <button className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>Rejoindre</button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      {activeTab === 'home' && (
        <section className="cta">
          <div className="cta-content">
            <h2>Pépite, c'est pour toi ?</h2>
            <p>Découvrez si votre idée a le potentiel d'être incubée</p>
            <Link href="/jeu">
              <button className="btn-primary btn-lg">Passer l'évaluation →</button>
            </Link>
          </div>
          <div className="cta-visual">
            <div className="star"></div>
            <div className="star"></div>
            <div className="star"></div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-section">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/b/b5/LOGO-ISM-SENEGAL-WIKI.jpg" 
                alt="ISM Logo"
                className="footer-logo-image"
              />
              <ul>
                <li><a href="#">À propos</a></li>
                <li><a href="#">Équipe</a></li>
                <li><a href="#">Impact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Apprendre</h4>
              <ul>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Ressources</a></li>
                <li><a href="#">Guide</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Community</h4>
              <ul>
                <li><a href="#">LinkedIn</a></li>
                <li><a href="#">Twitter</a></li>
                <li><a href="#">Discord</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Légal</h4>
              <ul>
                <li><a href="#">Mentions légales</a></li>
                <li><a href="#">Confidentialité</a></li>
                <li><a href="#">Conditions</a></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2026 ISM. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ISMShowcase;
