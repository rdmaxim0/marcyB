import React from 'react';
import { Service } from '../types';
import { getServiceImage } from '../utils/images';
import { ServiceDuration } from './ServiceDuration';
import './ServiceCard.scss';

interface ServiceCardProps {
  service: Service;
  actionLabel: string;
  onSelect: (service: Service) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  actionLabel,
  onSelect,
}) => {
  return (
    <article className="service-card">
      <div className="service-card__media">
        <img
          src={getServiceImage(service.imageUrl)}
          alt={service.title}
          loading="lazy"
        />
      </div>

      <div className="service-card__content">
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__desc">{service.description}</p>

        <ServiceDuration minutes={service.durationMin} />

        <div className="service-card__footer">
          <span className="service-card__price">Sob orçamento</span>
          <button
            type="button"
            className="service-card__btn"
            onClick={() => onSelect(service)}
          >
            {actionLabel}
          </button>
        </div>
      </div>
    </article>
  );
};