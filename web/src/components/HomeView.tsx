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
          viewBox="0 0 130 130"
          fill="none"
          aria-hidden="true"
        >
          {/* Ponto esquerdo do .y */}
          <circle cx="22" cy="96" r="11.5" fill="#4f5c31" />

          {/* Haste esquerda trançada */}
          <path d="M32 14 L52 14 L67 66 L49 71 Z" fill="#4f5c31" />
          <path
            d="M34 24 C43 29, 50 35, 57 43
               M38 39 C47 44, 54 50, 61 58
               M43 54 C49 58, 55 63, 61 68
               M49 20 C44 27, 40 34, 37 42
               M54 35 C49 42, 45 49, 42 57"
            stroke="#182414"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Haste direita longa trançada com curva inferior */}
          <path
            d="M88 14 L108 14 C97 54, 83 92, 60 107 C49 112, 39 109, 39 94 C52 91, 61 82, 68 65 Z"
            fill="#4f5c31"
          />
          <path
            d="M102 24 C93 31, 86 38, 79 47
               M95 41 C86 48, 79 56, 72 65
               M87 60 C78 68, 70 76, 61 84
               M77 79 C67 87, 56 94, 45 99
               M90 20 C95 28, 98 36, 99 45
               M83 37 C88 45, 90 54, 90 63
               M74 56 C78 64, 79 73, 77 82
               M63 76 C65 84, 64 92, 60 99"
            stroke="#182414"
            strokeWidth="3.2"
            strokeLinecap="round"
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