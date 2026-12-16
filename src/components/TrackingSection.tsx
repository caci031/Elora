import React, { useState, useEffect, useCallback } from 'react';
import {
  Search,
  Truck,
  MapPin,
  Package,
  CheckCircle2,
  Calendar,
  User,
  RefreshCw,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { Language, ShipmentRecord } from '../types';
import { fetchAllShipments, searchShipmentByCodeOrClient } from '../services/sheetdb';

interface TrackingSectionProps {
  currentLang: Language;
  initialTrackingCode?: string;
  onOpenShipping?: () => void;
  onOpenReturns?: () => void;
}

const copyByLang: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholder: string;
    searchBtn: string;
    searching: string;
    refreshBtn: string;
    quickCodesLabel: string;
    notFoundTitle: string;
    notFoundDesc: string;
    errorDesc: string;
    trackingLabel: string;
    clientLabel: string;
    originLabel: string;
    locationLabel: string;
    destinationLabel: string;
    etaLabel: string;
    statusLabel: string;
    stepWarehouse: string;
    stepTransit: string;
    stepDelivered: string;
    allShipmentsTitle: string;
    insuredBadge: string;
  }
> = {
  ca: {
    eyebrow: 'Logística Blindada · Temps Real',
    title: 'Seguiment d’Enviaments ELORA',
    subtitle:
      'Consulta en temps real l’estat, la ubicació actual i la data prevista de lliurament de la teva comanda assegurada.',
    placeholder: 'Introdueix el codi (ex: TRK_001, TRK_002) o el client...',
    searchBtn: 'Cercar Enviament',
    searching: 'Consultant...',
    refreshBtn: 'Actualitzar dades',
    quickCodesLabel: 'Codis actius disponibles:',
    notFoundTitle: 'No s’ha trobat cap enviament',
    notFoundDesc:
      'Verifica el codi de seguiment (per exemple TRK_001 o TRK_002) o consulta per identificador de client.',
    errorDesc:
      'No s’ha pogut connectar amb el servei de seguiment en aquest moment. Torna-ho a provar en uns segons.',
    trackingLabel: 'Codi de Seguiment',
    clientLabel: 'Client',
    originLabel: 'Origen',
    locationLabel: 'Ubicació Actual',
    destinationLabel: 'Destinació',
    etaLabel: 'Lliurament Previst (ETA)',
    statusLabel: 'Estat Actual',
    stepWarehouse: 'En magatzem',
    stepTransit: 'En trànsit',
    stepDelivered: 'Lliurat',
    allShipmentsTitle: 'Registre d’Enviaments Actius',
    insuredBadge: 'Transport blindat i assegurat al 100%',
  },
  es: {
    eyebrow: 'Logística Blindada · Tiempo Real',
    title: 'Seguimiento de Envíos ELORA',
    subtitle:
      'Consulta en tiempo real el estado, la ubicación actual y la fecha estimada de entrega de tu pedido asegurado.',
    placeholder: 'Introduce el código (ej: TRK_001, TRK_002) o el cliente...',
    searchBtn: 'Buscar Envío',
    searching: 'Consultando...',
    refreshBtn: 'Actualizar datos',
    quickCodesLabel: 'Códigos activos disponibles:',
    notFoundTitle: 'No se ha encontrado ningún envío',
    notFoundDesc:
      'Verifica el código de seguimiento (por ejemplo TRK_001 o TRK_002) o busca por identificador de cliente.',
    errorDesc:
      'No se ha podido conectar con el servicio de seguimiento en este momento. Inténtalo de nuevo en unos segundos.',
    trackingLabel: 'Código de Seguimiento',
    clientLabel: 'Cliente',
    originLabel: 'Origen',
    locationLabel: 'Ubicación Actual',
    destinationLabel: 'Destino',
    etaLabel: 'Entrega Prevista (ETA)',
    statusLabel: 'Estado Actual',
    stepWarehouse: 'En almacén',
    stepTransit: 'En tránsito',
    stepDelivered: 'Entregado',
    allShipmentsTitle: 'Registro de Envíos Activos',
    insuredBadge: 'Transporte blindado y asegurado al 100%',
  },
  en: {
    eyebrow: 'Armored Logistics · Real-Time',
    title: 'ELORA Shipment Tracking',
    subtitle:
      'Track the live status, current location, and estimated delivery date of your insured jewelry shipment.',
    placeholder: 'Enter tracking code (e.g. TRK_001, TRK_002) or client...',
    searchBtn: 'Track Shipment',
    searching: 'Checking...',
    refreshBtn: 'Refresh data',
    quickCodesLabel: 'Active tracking codes:',
    notFoundTitle: 'No matching shipment found',
    notFoundDesc:
      'Please check your tracking code (such as TRK_001 or TRK_002) or search by client reference.',
    errorDesc:
      'Unable to reach the tracking service right now. Please try again shortly.',
    trackingLabel: 'Tracking Code',
    clientLabel: 'Client',
    originLabel: 'Origin',
    locationLabel: 'Current Location',
    destinationLabel: 'Destination',
    etaLabel: 'Estimated Delivery (ETA)',
    statusLabel: 'Current Status',
    stepWarehouse: 'In warehouse',
    stepTransit: 'In transit',
    stepDelivered: 'Delivered',
    allShipmentsTitle: 'Active Shipments Ledger',
    insuredBadge: '100% insured armored courier',
  },
};

function formatTitleCase(value?: string): string {
  if (!value) return '—';
  return value
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

interface TimelineMeta {
  step: 1 | 2 | 3;
  percent: 10 | 50 | 100;
  barClass: string;
  badgeClass: string;
  softBadgeClass: string;
  ringClass: string;
  textClass: string;
  nodeClass: string;
}

function getTimelineMeta(status: string): TimelineMeta {
  const normalized = (status || '').toLowerCase();

  if (
    normalized.includes('lliurat') ||
    normalized.includes('entregat') ||
    normalized.includes('entregado') ||
    normalized.includes('delivered')
  ) {
    return {
      step: 3,
      percent: 100,
      barClass: 'bg-emerald-600',
      badgeClass: 'bg-emerald-600 text-white',
      softBadgeClass: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
      ringClass: 'ring-emerald-600',
      textClass: 'text-emerald-700',
      nodeClass: 'bg-emerald-600 border-emerald-600 text-white',
    };
  }

  if (
    normalized.includes('trànsit') ||
    normalized.includes('transit') ||
    normalized.includes('camí') ||
    normalized.includes('ruta')
  ) {
    return {
      step: 2,
      percent: 50,
      barClass: 'bg-blue-600',
      badgeClass: 'bg-blue-600 text-white',
      softBadgeClass: 'bg-blue-50 text-blue-800 border border-blue-200',
      ringClass: 'ring-blue-600',
      textClass: 'text-blue-700',
      nodeClass: 'bg-blue-600 border-blue-600 text-white',
    };
  }

  return {
    step: 1,
    percent: 10,
    barClass: 'bg-amber-500',
    badgeClass: 'bg-amber-600 text-white',
    softBadgeClass: 'bg-amber-50 text-amber-800 border border-amber-200',
    ringClass: 'ring-amber-500',
    textClass: 'text-amber-700',
    nodeClass: 'bg-amber-500 border-amber-500 text-white',
  };
}

export const TrackingSection: React.FC<TrackingSectionProps> = ({
  currentLang,
  initialTrackingCode,
  onOpenShipping,
  onOpenReturns,
}) => {
  const copy = copyByLang[currentLang];
  const [query, setQuery] = useState<string>(initialTrackingCode || '');
  const [allShipments, setAllShipments] = useState<ShipmentRecord[]>([]);
  const [selectedShipment, setSelectedShipment] = useState<ShipmentRecord | null>(null);
  const [isLoadingList, setIsLoadingList] = useState<boolean>(true);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [hasSearchedEmpty, setHasSearchedEmpty] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadShipments = useCallback(
    async (preferredCode?: string) => {
      setIsLoadingList(true);
      setErrorMessage(null);
      try {
        const rows = await fetchAllShipments();
        setAllShipments(rows);

        const codeToPick = preferredCode || initialTrackingCode;
        if (codeToPick) {
          const match = rows.find(
            (r) => r.tracking_code?.toLowerCase() === codeToPick.toLowerCase()
          );
          if (match) {
            setSelectedShipment(match);
            setQuery(match.tracking_code);
            setHasSearchedEmpty(false);
            return;
          }
        }

        if (rows.length > 0 && !selectedShipment) {
          setSelectedShipment(rows[0]);
        }
      } catch {
        setErrorMessage(copy.errorDesc);
      } finally {
        setIsLoadingList(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [initialTrackingCode, copy.errorDesc]
  );

  useEffect(() => {
    loadShipments(initialTrackingCode);
  }, [loadShipments, initialTrackingCode]);

  const handleSearch = async (e?: React.FormEvent, explicitCode?: string) => {
    if (e) e.preventDefault();
    const targetQuery = (explicitCode ?? query).trim();
    if (!targetQuery) return;

    if (explicitCode) {
      setQuery(explicitCode);
    }

    setIsSearching(true);
    setErrorMessage(null);
    setHasSearchedEmpty(false);

    try {
      const results = await searchShipmentByCodeOrClient(targetQuery);
      if (results.length > 0) {
        setSelectedShipment(results[0]);
      } else {
        setSelectedShipment(null);
        setHasSearchedEmpty(true);
      }
    } catch {
      setErrorMessage(copy.errorDesc);
    } finally {
      setIsSearching(false);
    }
  };

  const timelineMeta = selectedShipment
    ? getTimelineMeta(selectedShipment.status)
    : getTimelineMeta('en magatzem');

  return (
    <section id="tracking" className="py-16 lg:py-24 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase mb-3">
              <Truck className="w-3.5 h-3.5 text-[#A8834F]" />
              <span>{copy.eyebrow}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A1816] font-normal tracking-tight text-balance">
              {copy.title}
            </h2>
            <p className="mt-3 text-[#5F574E] text-base sm:text-lg font-light leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          <button
            onClick={() => loadShipments(query || undefined)}
            disabled={isLoadingList}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#DED7CB] hover:border-[#A8834F] text-xs font-medium tracking-wider uppercase text-[#3A3530] transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#A8834F] ${isLoadingList ? 'animate-spin' : ''}`} />
            <span>{copy.refreshBtn}</span>
          </button>
        </div>

        {/* Search Box */}
        <div className="bg-white border border-[#E5DDD0] p-5 sm:p-8 shadow-sm space-y-4">
          <form onSubmit={(e) => handleSearch(e)} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8C8276] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.placeholder}
                className="w-full pl-11 pr-4 py-3.5 bg-[#FAF8F5] border border-[#DED7CB] focus:border-[#A8834F] focus:outline-none text-sm text-[#1A1816] transition-colors"
                aria-label={copy.trackingLabel}
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="px-7 py-3.5 bg-[#1A1816] hover:bg-[#A8834F] text-[#FAF8F5] text-xs font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer shrink-0 disabled:opacity-60"
            >
              {isSearching ? copy.searching : copy.searchBtn}
            </button>
          </form>

          {/* Clickable Quick Tracking Codes from live SheetDB */}
          {allShipments.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="text-[#8C8276] uppercase tracking-wider text-[11px]">
                {copy.quickCodesLabel}
              </span>
              {allShipments.map((row) => {
                const isSelected =
                  selectedShipment?.tracking_code?.toLowerCase() ===
                  row.tracking_code?.toLowerCase();
                return (
                  <button
                    key={row.tracking_code}
                    type="button"
                    onClick={() => handleSearch(undefined, row.tracking_code)}
                    className={`px-3 py-1 border text-xs font-mono tracking-wider transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A1816] text-[#FAF8F5] border-[#1A1816]'
                        : 'bg-[#FAF8F5] text-[#3A3530] border-[#DED7CB] hover:border-[#A8834F]'
                    }`}
                  >
                    {row.tracking_code}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-5 bg-[#FAF2F0] border border-[#D8B4AC] text-[#7A352A] flex items-center gap-3 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Not Found State */}
        {hasSearchedEmpty && !errorMessage && (
          <div className="p-8 bg-white border border-[#E5DDD0] text-center space-y-2">
            <Package className="w-8 h-8 text-[#A8834F] mx-auto" />
            <h3 className="font-serif text-2xl text-[#1A1816]">{copy.notFoundTitle}</h3>
            <p className="text-sm text-[#6B6358] max-w-md mx-auto">{copy.notFoundDesc}</p>
          </div>
        )}

        {/* Active Shipment Detailed Card */}
        {selectedShipment && !hasSearchedEmpty && (
          <div className="bg-white border border-[#DDD3C2] shadow-[0_12px_32px_rgba(26,24,22,0.06)] overflow-hidden">
            {/* Dark Banner Header */}
            <div className="bg-[#1A1816] text-[#FAF8F5] p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#EADBCE] block">
                  {copy.trackingLabel}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-2xl sm:text-3xl font-semibold tracking-wider text-white">
                    {selectedShipment.tracking_code}
                  </span>
                  <span className={`px-3 py-1 text-[11px] uppercase tracking-widest font-semibold ${timelineMeta.badgeClass}`}>
                    {formatTitleCase(selectedShipment.status)} · {timelineMeta.percent}%
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#EADBCE] border-t sm:border-t-0 pt-3 sm:pt-0 border-[#2D2A26]">
                <ShieldCheck className="w-4 h-4 text-[#A8834F] shrink-0" />
                <span>{copy.insuredBadge}</span>
              </div>
            </div>

            {/* Visual Timeline Progress Bar (10% En magatzem · 50% Blava En trànsit · 100% Verda Lliurat) */}
            <div className="p-5 sm:p-8 bg-[#FAF8F4] border-b border-[#E8E2D9]">
              <div className="max-w-3xl mx-auto space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#736B61] font-medium">
                    {currentLang === 'es'
                      ? 'Progreso del Envío (Timeline)'
                      : currentLang === 'en'
                      ? 'Delivery Timeline Progress'
                      : 'Progrés de l’Enviament (Timeline)'}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold uppercase tracking-wider ${timelineMeta.textClass}`}>
                      {formatTitleCase(selectedShipment.status)}
                    </span>
                    <span className={`px-2.5 py-0.5 text-xs font-bold tabular-nums rounded-full ${timelineMeta.badgeClass}`}>
                      {timelineMeta.percent}%
                    </span>
                  </div>
                </div>

                {/* Progress Track */}
                <div
                  className="w-full h-3.5 bg-[#E6DFD3] rounded-full overflow-hidden border border-[#DCD4C6]"
                  role="progressbar"
                  aria-valuenow={timelineMeta.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${copy.statusLabel}: ${selectedShipment.status} (${timelineMeta.percent}%)`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${timelineMeta.barClass}`}
                    style={{ width: `${timelineMeta.percent}%` }}
                  />
                </div>

                {/* 3 Timeline Milestones */}
                <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-1">
                  {[
                    { step: 1, pct: '10%', label: copy.stepWarehouse, icon: Package },
                    { step: 2, pct: '50%', label: copy.stepTransit, icon: Truck },
                    { step: 3, pct: '100%', label: copy.stepDelivered, icon: CheckCircle2 },
                  ].map(({ step, pct, label, icon: Icon }) => {
                    const completed = timelineMeta.step >= step;
                    const isCurrent = timelineMeta.step === step;
                    return (
                      <div key={step} className="flex flex-col items-center text-center space-y-1.5">
                        <div
                          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border transition-all duration-300 ${
                            completed
                              ? timelineMeta.nodeClass
                              : 'bg-white border-[#DED7CB] text-[#9C9488]'
                          } ${isCurrent ? `ring-2 ring-offset-2 ${timelineMeta.ringClass}` : ''}`}
                        >
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span
                          className={`text-[11px] sm:text-xs uppercase tracking-wider ${
                            completed ? 'text-[#1A1816] font-semibold' : 'text-[#8C8276]'
                          }`}
                        >
                          {label}
                        </span>
                        <span
                          className={`text-[10px] font-mono tabular-nums ${
                            isCurrent ? `${timelineMeta.textClass} font-bold` : 'text-[#9C9488]'
                          }`}
                        >
                          {pct}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Data Fields Grid */}
            <div className="p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8276] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#A8834F]" />
                  {copy.clientLabel}
                </span>
                <p className="font-serif text-lg text-[#1A1816] font-medium">
                  {formatTitleCase(selectedShipment.client)}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8276] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#A8834F]" />
                  {copy.originLabel}
                </span>
                <p className="font-serif text-lg text-[#1A1816] font-medium">
                  {formatTitleCase(selectedShipment.origin)}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8276] flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#A8834F]" />
                  {copy.locationLabel}
                </span>
                <p className="font-serif text-lg text-[#A8834F] font-semibold">
                  {formatTitleCase(selectedShipment.location)}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8276] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#A8834F]" />
                  {copy.destinationLabel}
                </span>
                <p className="font-serif text-lg text-[#1A1816] font-medium">
                  {formatTitleCase(selectedShipment.destination)}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8276] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#A8834F]" />
                  {copy.etaLabel}
                </span>
                <p className="font-serif text-lg text-[#1A1816] font-semibold tabular-nums">
                  {selectedShipment.eta || '—'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Active Shipments Overview Table */}
        {allShipments.length > 0 && (
          <div className="bg-white border border-[#E5DDD0] overflow-hidden">
            <div className="px-5 py-4 bg-[#FAF8F5] border-b border-[#E8E2D9] flex items-center justify-between">
              <h3 className="font-serif text-xl text-[#1A1816]">{copy.allShipmentsTitle}</h3>
              <span className="text-xs text-[#8C7355] uppercase tracking-wider">
                {allShipments.length}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#EFEAE2] text-[11px] uppercase tracking-wider text-[#8C8276] bg-[#FAF8F4]">
                    <th className="py-3 px-4 font-medium">{copy.trackingLabel}</th>
                    <th className="py-3 px-4 font-medium">{copy.clientLabel}</th>
                    <th className="py-3 px-4 font-medium">{copy.originLabel}</th>
                    <th className="py-3 px-4 font-medium">{copy.destinationLabel}</th>
                    <th className="py-3 px-4 font-medium">{copy.locationLabel}</th>
                    <th className="py-3 px-4 font-medium">{copy.statusLabel}</th>
                    <th className="py-3 px-4 font-medium">{copy.etaLabel}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EAE1]">
                  {allShipments.map((row) => {
                    const isRowSelected =
                      selectedShipment?.tracking_code?.toLowerCase() ===
                      row.tracking_code?.toLowerCase();
                    const rowMeta = getTimelineMeta(row.status);
                    return (
                      <tr
                        key={row.tracking_code}
                        onClick={() => {
                          setSelectedShipment(row);
                          setQuery(row.tracking_code);
                          setHasSearchedEmpty(false);
                        }}
                        className={`cursor-pointer transition-colors ${
                          isRowSelected ? 'bg-[#F5EFE6]/70' : 'hover:bg-[#FAF8F5]'
                        }`}
                      >
                        <td className="py-3 px-4 font-mono font-semibold text-[#1A1816] whitespace-nowrap">
                          {row.tracking_code}
                        </td>
                        <td className="py-3 px-4 text-[#5C554B] whitespace-nowrap">
                          {formatTitleCase(row.client)}
                        </td>
                        <td className="py-3 px-4 text-[#5C554B] whitespace-nowrap">
                          {formatTitleCase(row.origin)}
                        </td>
                        <td className="py-3 px-4 text-[#5C554B] whitespace-nowrap">
                          {formatTitleCase(row.destination)}
                        </td>
                        <td className="py-3 px-4 text-[#A8834F] font-medium whitespace-nowrap">
                          {formatTitleCase(row.location)}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className={`inline-block px-2.5 py-0.5 text-[11px] uppercase tracking-wider font-medium ${rowMeta.softBadgeClass}`}>
                            {formatTitleCase(row.status)} · {rowMeta.percent}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-[#1A1816] tabular-nums whitespace-nowrap">
                          {row.eta}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* International Shipping & 30-Day Returns Quick Links */}
        <div className="bg-[#FAF8F4] border border-[#E5DDD0] p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1 max-w-2xl">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8C7355] block">
              {currentLang === 'es'
                ? 'Logística B2C UE / Extra-UE & Garantía'
                : currentLang === 'en'
                ? 'EU / Non-EU Logistics & Guarantee'
                : 'Logística B2C UE / Extra-UE & Garantia'}
            </span>
            <p className="text-xs sm:text-sm text-[#5C554B] font-light leading-relaxed">
              {currentLang === 'es'
                ? 'Envío asegurado 24–48 h dentro de la UE. Para destinos fuera de la UE, consulta plazos y posibles aranceles aduaneros, así como nuestras condiciones de devolución de 30 días.'
                : currentLang === 'en'
                ? 'Insured 24–48h delivery across the EU. For non-EU orders, review transit lead times, potential customs duties, and our 30-day return policy.'
                : 'Enviament assegurat 24–48 h dins la UE. Per a destinacions fora de la UE, consulta terminis i possibles aranzels duaners, així com la política de devolució de 30 dies.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onOpenShipping && (
              <button
                type="button"
                onClick={onOpenShipping}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1A1816] hover:bg-[#A8834F] text-[#FAF8F5] text-xs font-medium tracking-[0.15em] uppercase transition-colors cursor-pointer"
              >
                <span>
                  {currentLang === 'es'
                    ? 'Envíos y Aduanas'
                    : currentLang === 'en'
                    ? 'Shipping & Customs'
                    : 'Enviaments i Duanes'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {onOpenReturns && (
              <button
                type="button"
                onClick={onOpenReturns}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#DED7CB] hover:border-[#A8834F] text-[#1A1816] text-xs font-medium tracking-[0.15em] uppercase transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#A8834F]" />
                <span>
                  {currentLang === 'es'
                    ? 'Devoluciones (30 días)'
                    : currentLang === 'en'
                    ? 'Returns (30 Days)'
                    : 'Devolucions (30 dies)'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
