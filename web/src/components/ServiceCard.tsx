import React from 'react';
import { Clock } from 'lucide-react';
import { Service } from '../types';
import { getServiceImage } from '../utils/images';
import './ServiceCard.scss';

interface ServiceCardProps {
  service: Service;
  onReserve: () => void;
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}min`;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, '0')}`;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onReserve }) => {
  return (
    <article className="service-card">
      <div className="service-card__media">
        <img src={getServiceImage(service.title, service.imageUrl)} alt={service.title} />
      </div>

      <div className="service-card__content">
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__desc">{service.description}</p>

        <div className="service-card__duration">
          <Clock size={13} />
          <span>Tempo estimado: {formatDuration(service.durationMin)}</span>
        </div>

        <div className="service-card__footer">
          <span className="service-card__price">Sob orçamento</span>
          <button type="button" className="service-card__btn" onClick={onReserve}>
            Reservar
          </button>
        </div>
      </div>
    </article>
  );
};