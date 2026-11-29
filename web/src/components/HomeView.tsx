import React from 'react';
import { MapPin, ArrowRight, User as UserIcon } from 'lucide-react';
import { Service, User } from '../types';
import { ServiceCard } from './ServiceCard';
import { MarcyLogo } from './MarcyLogo';
import './HomeView.scss';

interface HomeViewProps {
  services: Service[];
  user: User | null;
  onSelectService: (service: Service) => void;
  onNavigateServices: () => void;
  onNavigateAuth: () => void;
}

const STYLE_TAGS = ['NAGÔ', 'TWIST', 'BOX BRAIDS', 'FULANI', 'GYPSY'];

export const HomeView: React.FC<HomeViewProps> = ({
  services,
  user,
  onSelectService,
  onNavigateServices,
  onNavigateAuth,
}) => {
  const featuredServices = services.slice(0, 4);

  return (
    <div className="home-view">
      {/* HERO SECTION */}
      <section className="hero-section">
        <header className="hero-header">
          <MarcyLogo variant="light" />
          <button type="button" className="hero-auth-btn" onClick={onNavigateAuth}>
            <UserIcon size={15} />
            <span>{user ? user.name.split(' ')[0] : 'Entrar'}</span>
          </button>
        </header>

        <div className="hero-meta">
          <span className="hero-location">
            <MapPin size={14} />
            Campo Grande • RJ
          </span>
          <span className="hero-status">
            <span className="status-dot" />
            Estúdio Aberto
          </span>
        </div>

        <h1 className="hero-title">
          A rua escuta
          <br />e a preta fala.
        </h1>

        <div className="hero-tags">
          {STYLE_TAGS.map((tag) => (
            <span key={tag} className="hero-tag">
              {tag}
            </span>
          ))}
        </div>

        <button type="button" className="hero-cta" onClick={onNavigateServices}>
          <span>Escolher Trança &amp; Horário</span>
          <ArrowRight size={20} />
        </button>
      </section>

      {/* BANNER DE REGRAS (50% | WhatsApp | 15 min) */}
      <section className="info-banner">
        <div className="info-banner__item">
          <strong>50%</strong>
          <span>Sinal Reserva</span>
        </div>
        <div className="info-banner__divider" />
        <div className="info-banner__item">
          <strong>WhatsApp</strong>
          <span>Orçamentos</span>
        </div>
        <div className="info-banner__divider" />
        <div className="info-banner__item">
          <strong>15 min</strong>
          <span>Tolerância</span>
        </div>
      </section>

      {/* SERVIÇOS EM DESTAQUE */}
      <section className="featured-section">
        <div className="featured-header">
          <h2>
            Serviços em
            <br />
            Destaque
          </h2>
          <button type="button" className="view-all-btn" onClick={onNavigateServices}>
            <span>
              Ver todos <ArrowRight size={15} />
            </span>
            <strong>({services.length})</strong>
          </button>
        </div>

        <div className="featured-list">
          {featuredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onReserve={() => onSelectService(service)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};