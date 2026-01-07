
import React from 'react';
import FintechUseCase from './use-cases/FintechUseCase';
import RetailUseCase from './use-cases/RetailUseCase';
import SaaSUseCase from './use-cases/SaaSUseCase';
import HealthcareUseCase from './use-cases/HealthcareUseCase';
import ManufacturingUseCase from './use-cases/ManufacturingUseCase';
import AnalystsUseCase from './use-cases/AnalystsUseCase';
import PMUseCase from './use-cases/PMUseCase';
import ExecutivesUseCase from './use-cases/ExecutivesUseCase';
import AnomalyUseCase from './use-cases/AnomalyUseCase';
import ReportingUseCase from './use-cases/ReportingUseCase';
import ForecastingUseCase from './use-cases/ForecastingUseCase';

interface UseCaseViewProps {
  id: string;
  onStartTrial: () => void;
}

const UseCaseView: React.FC<UseCaseViewProps> = ({ id, onStartTrial }) => {
  switch (id) {
    case 'fintech': return <FintechUseCase onStart={onStartTrial} />;
    case 'retail': return <RetailUseCase onStart={onStartTrial} />;
    case 'saas': return <SaaSUseCase onStart={onStartTrial} />;
    case 'healthcare': return <HealthcareUseCase onStart={onStartTrial} />;
    case 'manufacturing': return <ManufacturingUseCase onStart={onStartTrial} />;
    case 'analysts': return <AnalystsUseCase onStart={onStartTrial} />;
    case 'product-managers': return <PMUseCase onStart={onStartTrial} />;
    case 'executives': return <ExecutivesUseCase onStart={onStartTrial} />;
    case 'anomaly': return <AnomalyUseCase onStart={onStartTrial} />;
    case 'reporting': return <ReportingUseCase onStart={onStartTrial} />;
    case 'forecasting': return <ForecastingUseCase onStart={onStartTrial} />;
    default: return <div className="pt-32 text-center text-white">Use case not found.</div>;
  }
};

export default UseCaseView;
