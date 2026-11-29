import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { Service } from '../types';
import { getNowMinutes } from '../utils/date';
import { ServiceCard } from './ServiceCard';
import './HomeView.scss';

interface HomeViewProps {
  services: Service[];
  onGoToServices: () => void;
  onSelectService: (service: Service) => void;
}

const STYLE_TAGS = ['NAGÔ', 'TWIST', 'BOX BRAIDS', 'FULANI', 'GYPSY'];

export const HomeView: React.FC<HomeViewProps> = ({
  services,
  onGoToServices,
  onSelectService,
}) => {
  const nowMinutes = getNowMinutes();
  const isOpen = nowMinutes >= 8 * 60 && nowMinutes < 20 * 60;
  const featuredServices =
    services.length > 4 ? services.slice(-4).reverse() : services;

  return (
    <div className="home-view">
      <section className="hero-section">
        <svg
          className="hero-section__watermark"
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <circle cx="22" cy="86" r="12" fill="#66723e" />
          <path d="M34 18 L52 18 L66 64 L50 68 Z" fill="#66723e" />
          <path
            d="M84 18 L102 18 C92 52, 80 86, 60 98 C50 102, 42 100, 42 86 C54 84, 62 76, 68 62 Z"
            fill="#66723e"
          />
        </svg>

        <div className="hero-meta">
          <span className="hero-location">
            <MapPin size={14} />
            Campo Grande • RJ
          </span>
          <span className={`hero-status ${isOpen ? 'hero-status--open' : 'hero-status--closed'}`}>
            <span className="status-dot" />
            {isOpen ? 'Estúdio Aberto' : 'Fechado • 08h às 20h'}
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

        <button type="button" className="hero-cta" onClick={onGoToServices}>
          <span>Escolher Trança &amp; Horário</span>
          <ArrowRight size={20} />
        </button>
      </section>

      <section className="info-banner" aria-label="Regras do estúdio">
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

      <section className="featured-section">
        <div className="featured-header">
          <h2>
            Serviços em
            <br />
            Destaque
          </h2>
          <button type="button" className="view-all-btn" onClick={onGoToServices}>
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
              actionLabel="Reservar"
              onSelect={onSelectService}
            />
          ))}
        </div>
      </section>
    </div>
  );
};