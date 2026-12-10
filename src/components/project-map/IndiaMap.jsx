import { useEffect, useMemo, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'

const markerColors = {
  'Hydro Power': 'hydro',
  'Solar Energy': 'solar',
  'Civil Engineering': 'civil',
  'Mechanical Engineering': 'mechanical',
  'Electrical Engineering': 'electrical',
}

function createMarkerIcon(project, selected) {
  const color = markerColors[project.category] ?? 'civil'
  return L.divIcon({
    className: 'sseb-project-marker',
    html: `<span class="sseb-project-marker__pin sseb-project-marker__pin--${color}${selected ? ' is-selected' : ''}"><span></span></span>`,
    iconSize: [32, 40],
    iconAnchor: [16, 36],
    popupAnchor: [0, -34],
  })
}

function popupContent(project) {
  const wrapper = document.createElement('div')
  wrapper.className = 'sseb-map-popup'
  const title = document.createElement('strong')
  title.textContent = project.name
  const location = document.createElement('span')
  location.textContent = `${project.location}, ${project.state}`
  const category = document.createElement('small')
  category.textContent = project.category
  wrapper.append(title, location, category)
  return wrapper
}

function ProjectMarkers({ projects, selectedId, onSelect }) {
  const map = useMap()

  useEffect(() => {
    const cluster = L.markerClusterGroup({
      showCoverageOnHover: false,
      spiderfyOnMaxZoom: true,
      disableClusteringAtZoom: 7,
      maxClusterRadius: 44,
      iconCreateFunction: (group) =>
        L.divIcon({
          className: 'sseb-project-cluster',
          html: `<span>${group.getChildCount()}</span>`,
          iconSize: [42, 42],
        }),
    })

    projects.forEach((project) => {
      const marker = L.marker([project.latitude, project.longitude], {
        icon: createMarkerIcon(project, project.id === selectedId),
        title: `${project.name} — ${project.location}, ${project.state}`,
        alt: project.name,
        keyboard: true,
      })
      marker.bindPopup(popupContent(project), { maxWidth: 280 })
      marker.on('click', () => onSelect(project, { focus: true }))
      cluster.addLayer(marker)
    })

    map.addLayer(cluster)
    return () => {
      map.removeLayer(cluster)
      cluster.clearLayers()
    }
  }, [map, onSelect, projects, selectedId])

  return null
}

function MapViewport({ projects, focusRequest, initialBounds }) {
  const map = useMap()
  const previousFocus = useRef(focusRequest)
  const bounds = useMemo(
    () => projects.map((project) => [project.latitude, project.longitude]),
    [projects],
  )

  useEffect(() => {
    if (!bounds.length) return
    if (initialBounds) {
      map.fitBounds(initialBounds, { padding: [24, 24] })
      return
    }
    if (bounds.length === 1) {
      map.setView(bounds[0], 8)
      return
    }
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 7 })
  }, [bounds, initialBounds, map])

  useEffect(() => {
    if (!focusRequest || focusRequest === previousFocus.current) return
    previousFocus.current = focusRequest
    map.flyTo(focusRequest.position, Math.max(map.getZoom(), 8), { duration: 0.7 })
  }, [focusRequest, map])

  return null
}

function MapResizeObserver() {
  const map = useMap()

  useEffect(() => {
    const container = map.getContainer()
    const observer = new ResizeObserver(() => map.invalidateSize({ pan: false }))
    observer.observe(container)
    return () => observer.disconnect()
  }, [map])

  return null
}

export default function IndiaMap({
  projects,
  selected,
  onSelect,
  focusRequest,
  initialBounds,
  tileError,
  onTileError,
}) {
  return (
    <div className="relative z-0 isolate h-[480px] min-w-0 overflow-hidden rounded-2xl border border-line bg-subtle sm:h-[600px] xl:h-[680px]">
      {tileError && (
        <p role="status" className="absolute left-3 right-3 top-3 z-[1000] rounded-lg bg-white/95 p-3 text-sm text-ink shadow-card">
          Map tiles could not be loaded.
        </p>
      )}
      <MapContainer
        center={[22.5, 79]}
        zoom={5}
        minZoom={4}
        maxZoom={16}
        scrollWheelZoom
        keyboard
        aria-label="Interactive map of SSEB project locations in India"
        className="h-full w-full"
      >
        <MapResizeObserver />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          eventHandlers={{ tileerror: onTileError }}
        />
        <ProjectMarkers
          projects={projects}
          selectedId={selected?.id}
          onSelect={onSelect}
        />
        <MapViewport projects={projects} focusRequest={focusRequest} initialBounds={initialBounds} />
      </MapContainer>
    </div>
  )
}
