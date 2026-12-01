import React, { useEffect, useMemo, useRef } from 'react';
import maplibregl, {
  GeoJSONSource,
  Map as MapLibreMap,
  MapMouseEvent,
  Marker,
  Popup,
  StyleSpecification,
} from 'maplibre-gl';
import { LAOS_CENTER, LAOS_DEFAULT_ZOOM } from '../data/loadLaosDataset';
import { Language, Village } from '../types';

export type MapStyleMode = 'street' | 'satellite';

export interface CameraTarget {
  center: [number, number];
  zoom: number;
  pitch?: number;
  duration?: number;
  nonce: number;
}

interface LaosMapProps {
  villages: Village[];
  selectedVillageId: string | null;
  language: Language;
  mapStyle: MapStyleMode;
  cameraTarget: CameraTarget | null;
  pickMode: boolean;
  pickedCoords: [number, number] | null;
  onSelectVillage: (village: Village) => void;
  onPickCoords: (coords: [number, number]) => void;
}

const SOURCE_ID = 'laos-villages';
const CLUSTER_LAYER_ID = 'village-clusters';
const CLUSTER_COUNT_LAYER_ID = 'village-cluster-count';
const POINT_LAYER_ID = 'village-points';
const HIGHLIGHT_POINT_LAYER_ID = 'village-points-highlighted';

function buildMapStyle(mode: MapStyleMode): StyleSpecification {
  const glyphs = 'https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf';

  if (mode === 'satellite') {
    return {
      version: 8,
      glyphs,
      sources: {
        esri: {
          type: 'raster',
          tiles: [
            'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
          ],
          tileSize: 256,
          attribution: '© Esri, Maxar, Earthstar Geographics',
        },
        labels: {
          type: 'raster',
          tiles: [
            'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
          ],
          tileSize: 256,
          attribution: '© Esri',
        },
      },
      layers: [
        { id: 'esri-satellite', type: 'raster', source: 'esri' },
        { id: 'esri-labels', type: 'raster', source: 'labels', paint: { 'raster-opacity': 0.9 } },
      ],
    };
  }

  return {
    version: 8,
    glyphs,
    sources: {
      osm: {
        type: 'raster',
        tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
        tileSize: 256,
        attribution: '© OpenStreetMap contributors',
      },
    },
    layers: [{ id: 'osm-standard', type: 'raster', source: 'osm' }],
  };
}

export const LaosMap: React.FC<LaosMapProps> = ({
  villages,
  selectedVillageId,
  language,
  mapStyle,
  cameraTarget,
  pickMode,
  pickedCoords,
  onSelectVillage,
  onPickCoords,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const selectedMarkerRef = useRef<Marker | null>(null);
  const pickMarkerRef = useRef<Marker | null>(null);
  const hoverPopupRef = useRef<Popup | null>(null);

  const pickModeRef = useRef(pickMode);
  const onPickCoordsRef = useRef(onPickCoords);
  const onSelectVillageRef = useRef(onSelectVillage);
  const languageRef = useRef(language);
  const styleRef = useRef<MapStyleMode>(mapStyle);
  const styleReadyRef = useRef(false);

  pickModeRef.current = pickMode;
  onPickCoordsRef.current = onPickCoords;
  onSelectVillageRef.current = onSelectVillage;
  languageRef.current = language;

  // Map villageId -> Village for O(1) lookup on WebGL click
  const villageById = useMemo(() => {
    const map = new Map<string, Village>();
    villages.forEach((v) => map.set(v.id, v));
    return map;
  }, [villages]);

  const villageByIdRef = useRef(villageById);
  villageByIdRef.current = villageById;

  // Build compact GeoJSON FeatureCollection for all 8,509+ villages
  const geojson = useMemo<GeoJSON.FeatureCollection<GeoJSON.Point>>(
    () => ({
      type: 'FeatureCollection',
      features: villages.map((v) => ({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: v.coordinates,
        },
        properties: {
          id: v.id,
          nameLo: v.name.lo,
          nameEn: v.name.en,
          nameJa: v.name.ja,
          highlighted: v.featured || v.heroCredit || v.posts.length > 0 || v.isUserCreated ? 1 : 0,
          postCount: v.posts.length,
        },
      })),
    }),
    [villages]
  );

  const geojsonRef = useRef(geojson);
  geojsonRef.current = geojson;

  const ensureVillageLayers = (map: MapLibreMap) => {
    if (map.getSource(SOURCE_ID)) {
      const src = map.getSource(SOURCE_ID) as GeoJSONSource;
      src.setData(geojsonRef.current);
      return;
    }

    map.addSource(SOURCE_ID, {
      type: 'geojson',
      data: geojsonRef.current,
      cluster: true,
      clusterMaxZoom: 11,
      clusterRadius: 44,
    });

    // 1. Cluster circles
    map.addLayer({
      id: CLUSTER_LAYER_ID,
      type: 'circle',
      source: SOURCE_ID,
      filter: ['has', 'point_count'],
      paint: {
        'circle-color': [
          'step',
          ['get', 'point_count'],
          '#237a52', // < 30
          30,
          '#175c3c', // 30 - 149
          150,
          '#11452d', // 150 - 499
          500,
          '#b45309', // 500+
        ],
        'circle-radius': [
          'step',
          ['get', 'point_count'],
          16,
          30,
          20,
          150,
          24,
          500,
          28,
        ],
        'circle-stroke-width': 2.5,
        'circle-stroke-color': '#faf8f3',
        'circle-opacity': 0.92,
      },
    });

    // 2. Cluster counts
    map.addLayer({
      id: CLUSTER_COUNT_LAYER_ID,
      type: 'symbol',
      source: SOURCE_ID,
      filter: ['has', 'point_count'],
      layout: {
        'text-field': ['get', 'point_count_abbreviated'],
        'text-font': ['Open Sans Semibold'],
        'text-size': 12,
      },
      paint: {
        'text-color': '#faf8f3',
      },
    });

    // 3. Standard unclustered village dots
    map.addLayer({
      id: POINT_LAYER_ID,
      type: 'circle',
      source: SOURCE_ID,
      filter: ['all', ['!', ['has', 'point_count']], ['==', ['get', 'highlighted'], 0]],
      paint: {
        'circle-color': '#1e7a4e',
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 4.5, 13, 7, 16, 9],
        'circle-stroke-width': 1.8,
        'circle-stroke-color': '#ffffff',
        'circle-opacity': 0.92,
      },
    });

    // 4. Featured / story-rich / user-created village dots (warm gold!)
    map.addLayer({
      id: HIGHLIGHT_POINT_LAYER_ID,
      type: 'circle',
      source: SOURCE_ID,
      filter: ['all', ['!', ['has', 'point_count']], ['==', ['get', 'highlighted'], 1]],
      paint: {
        'circle-color': '#d9822b',
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 6.5, 13, 9, 16, 11],
        'circle-stroke-width': 2.4,
        'circle-stroke-color': '#fffbeb',
      },
    });
  };

  // Initialize MapLibre instance once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: buildMapStyle(mapStyle),
      center: LAOS_CENTER,
      zoom: LAOS_DEFAULT_ZOOM,
      minZoom: 4.5,
      maxZoom: 18,
      attributionControl: { compact: true },
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'bottom-left');

    const hoverPopup = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 12,
      className: 'village-hover-popup',
    });
    hoverPopupRef.current = hoverPopup;

    map.on('style.load', () => {
      styleReadyRef.current = true;
      ensureVillageLayers(map);
    });

    map.on('load', () => {
      styleReadyRef.current = true;
      ensureVillageLayers(map);
    });

    // Click handler for pickMode, clusters, and individual villages
    map.on('click', (e: MapMouseEvent) => {
      if (pickModeRef.current) {
        const lng = Number(e.lngLat.lng.toFixed(5));
        const lat = Number(e.lngLat.lat.toFixed(5));
        onPickCoordsRef.current([lng, lat]);
        return;
      }

      if (!map.getLayer(CLUSTER_LAYER_ID)) return;

      // Priority 1: highlighted village dot
      const hitPoints = map.queryRenderedFeatures(e.point, {
        layers: [HIGHLIGHT_POINT_LAYER_ID, POINT_LAYER_ID],
      });
      if (hitPoints.length > 0) {
        const vid = String(hitPoints[0].properties?.id ?? '');
        const found = villageByIdRef.current.get(vid);
        if (found) {
          hoverPopup.remove();
          onSelectVillageRef.current(found);
          return;
        }
      }

      // Priority 2: cluster circle -> expand zoom
      const hitClusters = map.queryRenderedFeatures(e.point, {
        layers: [CLUSTER_LAYER_ID],
      });
      if (hitClusters.length > 0) {
        const clusterId = hitClusters[0].properties?.cluster_id as number | undefined;
        const coords = (hitClusters[0].geometry as GeoJSON.Point).coordinates as [number, number];
        const source = map.getSource(SOURCE_ID) as GeoJSONSource | undefined;
        if (source && clusterId !== undefined) {
          source.getClusterExpansionZoom(clusterId).then((zoom) => {
            map.easeTo({
              center: coords,
              zoom: Math.min(zoom + 0.6, 14),
              duration: 700,
            });
          });
        }
      }
    });

    // Hover feedback for points & clusters
    map.on('mousemove', (e: MapMouseEvent) => {
      if (pickModeRef.current) {
        map.getCanvas().style.cursor = 'crosshair';
        hoverPopup.remove();
        return;
      }

      if (!map.getLayer(POINT_LAYER_ID)) return;

      const pointHits = map.queryRenderedFeatures(e.point, {
        layers: [HIGHLIGHT_POINT_LAYER_ID, POINT_LAYER_ID],
      });

      if (pointHits.length > 0) {
        map.getCanvas().style.cursor = 'pointer';
        const props = pointHits[0].properties ?? {};
        const coords = (pointHits[0].geometry as GeoJSON.Point).coordinates as [number, number];
        const lang = languageRef.current;
        const mainName =
          lang === 'lo' ? props.nameLo : lang === 'ja' ? props.nameJa : props.nameEn;
        const subName = lang === 'lo' ? props.nameEn : props.nameLo;
        const postCount = Number(props.postCount || 0);

        hoverPopup
          .setLngLat(coords)
          .setHTML(
            `<div style="font-family:inherit;padding:2px 4px;line-height:1.3">
              <div style="font-weight:700;font-size:12px;color:#faf8f3">${mainName}</div>
              <div style="font-size:10px;color:#fde68a">${subName}${postCount > 0 ? ` · ★ ${postCount}` : ''}</div>
            </div>`
          )
          .addTo(map);
        return;
      }

      hoverPopup.remove();

      const clusterHits = map.queryRenderedFeatures(e.point, {
        layers: [CLUSTER_LAYER_ID],
      });
      map.getCanvas().style.cursor = clusterHits.length > 0 ? 'pointer' : '';
    });

    map.on('mouseleave', () => {
      hoverPopup.remove();
    });

    mapRef.current = map;

    return () => {
      hoverPopup.remove();
      selectedMarkerRef.current?.remove();
      pickMarkerRef.current?.remove();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update GeoJSON data whenever villages change (e.g. initial load, new post, new village)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (styleReadyRef.current || map.getSource(SOURCE_ID)) {
      ensureVillageLayers(map);
    }
  }, [geojson]);

  // Switch between street and satellite
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleRef.current === mapStyle) return;
    styleRef.current = mapStyle;
    styleReadyRef.current = false;
    map.setStyle(buildMapStyle(mapStyle));
  }, [mapStyle]);

  // Update cursor in pickMode
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.getCanvas().style.cursor = pickMode ? 'crosshair' : '';
  }, [pickMode]);

  // Fly camera when target updates
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !cameraTarget) return;

    const isDesktop = window.innerWidth >= 1024;
    const padding =
      selectedVillageId && cameraTarget.zoom >= 13
        ? isDesktop
          ? { top: 60, bottom: 60, left: 320, right: 420 }
          : { top: 80, bottom: Math.round(window.innerHeight * 0.45), left: 20, right: 20 }
        : isDesktop
          ? { top: 60, bottom: 40, left: 340, right: 40 }
          : { top: 70, bottom: 40, left: 20, right: 20 };

    map.flyTo({
      center: cameraTarget.center,
      zoom: cameraTarget.zoom,
      pitch: cameraTarget.pitch ?? 0,
      duration: cameraTarget.duration ?? 1500,
      essential: true,
      padding,
    });
  }, [cameraTarget, selectedVillageId]);

  // Render hero animated pin for the currently selected village ONLY
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    selectedMarkerRef.current?.remove();
    selectedMarkerRef.current = null;

    if (!selectedVillageId) return;
    const village = villageById.get(selectedVillageId);
    if (!village) return;

    const el = document.createElement('div');
    el.className = 'pointer-events-none flex flex-col items-center';
    el.style.zIndex = '30';
    const displayName = village.name[language];

    el.innerHTML = `
      <div class="relative flex flex-col items-center">
        <div class="mb-1.5 whitespace-nowrap rounded-full bg-[#14532d] px-3 py-1 text-xs font-bold text-[#faf8f3] shadow-lg ring-2 ring-[#eab308]/90">
          <span>${displayName}</span>
          ${language !== 'lo' ? `<span class="ml-1.5 font-normal text-[#fde68a]">${village.name.lo}</span>` : ''}
        </div>
        <div class="relative flex items-center justify-center">
          <span class="village-pin-pulse pointer-events-none absolute left-1/2 top-1/2 h-11 w-11 rounded-full bg-[#eab308]/55"></span>
          <span class="village-pin-bounce relative flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#eab308] to-[#c26d18] text-white shadow-xl">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3" fill="#14532d" stroke="none"/></svg>
          </span>
        </div>
      </div>
    `;

    selectedMarkerRef.current = new maplibregl.Marker({
      element: el,
      anchor: 'bottom',
    })
      .setLngLat(village.coordinates)
      .addTo(map);
  }, [selectedVillageId, villageById, language]);

  // Render temporary pin while picking a new village location
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    pickMarkerRef.current?.remove();
    pickMarkerRef.current = null;

    if (pickMode && pickedCoords) {
      const el = document.createElement('div');
      el.innerHTML = `
        <div class="relative flex items-center justify-center">
          <span class="village-pin-pulse pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 rounded-full bg-[#ea580c]/50"></span>
          <span class="village-pin-bounce flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-white bg-[#ea580c] text-white shadow-xl">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
          </span>
        </div>
      `;
      pickMarkerRef.current = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat(pickedCoords)
        .addTo(map);
    }
  }, [pickMode, pickedCoords]);

  return <div ref={containerRef} className="h-full w-full" />;
};
