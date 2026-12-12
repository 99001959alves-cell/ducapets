import { useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import { STORE_INFO } from '../utils/petShop';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface ResolvedPlace {
  lat: number;
  lng: number;
  formattedAddress: string;
}

function EmbedFallbackMap() {
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    STORE_INFO.mapsQuery
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl border border-sky-100 bg-sky-50">
      <iframe
        title={`Mapa de localização do ${STORE_INFO.name}`}
        src={embedSrc}
        className="h-full min-h-[340px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

function InteractiveStoreMapContent() {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [hasError, setHasError] = useState(false);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const lastFetchedQueryRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ query: string; promise: Promise<void> } | null>(null);

  useEffect(() => {
    if (
      loadingStatus === APILoadingStatus.FAILED ||
      loadingStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      setHasError(true);
    }
  }, [loadingStatus]);

  useEffect(() => {
    if (!placesLib) return;
    const query = STORE_INFO.mapsQuery;
    if (lastFetchedQueryRef.current === query) return;

    let cancelled = false;

    const runSearch = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: query,
          fields: ['displayName', 'formattedAddress', 'location'],
          language: 'pt-BR',
          region: 'BR',
          maxResultCount: 1,
        });

        if (cancelled) return;
        lastFetchedQueryRef.current = query;

        const first = places?.[0];
        if (first?.location) {
          setResolvedPlace({
            lat: first.location.lat(),
            lng: first.location.lng(),
            formattedAddress: first.formattedAddress || STORE_INFO.fullAddress,
          });
        } else {
          setHasError(true);
        }
      } catch (err: unknown) {
        if (cancelled) return;
        lastFetchedQueryRef.current = query;
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('429') ||
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setHasError(true);
      } finally {
        inFlightRef.current = null;
      }
    };

    if (inFlightRef.current?.query === query) {
      void inFlightRef.current.promise;
    } else {
      const promise = runSearch();
      inFlightRef.current = { query, promise };
    }

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (hasError) {
    return <EmbedFallbackMap />;
  }

  if (!resolvedPlace) {
    return (
      <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-sky-100 bg-sky-50/70 p-6 text-center">
        <MapPin className="h-7 w-7 text-sky-600" aria-hidden="true" />
        <p className="text-sm font-medium text-slate-700">
          Carregando mapa interativo de Barreiras - BA...
        </p>
      </div>
    );
  }

  const position = { lat: resolvedPlace.lat, lng: resolvedPlace.lng };

  return (
    <div className="h-full min-h-[340px] w-full overflow-hidden rounded-2xl border border-sky-100 bg-sky-50">
      <GoogleMap
        defaultCenter={position}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%', minHeight: '340px' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={position}
          title={STORE_INFO.name}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin background="#0284C7" borderColor="#0369A1" glyphColor="#FFFFFF" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
            <div className="max-w-[220px] p-1 text-left">
              <p className="text-sm font-bold text-slate-900">{STORE_INFO.name}</p>
              <p className="mt-1 text-xs leading-snug text-slate-600">
                {resolvedPlace.formattedAddress}
              </p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function StoreMap() {
  if (!MAPS_API_KEY) {
    return <EmbedFallbackMap />;
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker']}
      language="pt-BR"
      region="BR"
    >
      <InteractiveStoreMapContent />
    </APIProvider>
  );
}
