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
        <img
          src="/logoHomeView.png"
          alt=""
          aria-hidden="true"
          className="hero-section__watermark"
        />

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

      <div className="home-surface-wrap">
        <div className="home-surface">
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
      </div>
    </div>
  );
};