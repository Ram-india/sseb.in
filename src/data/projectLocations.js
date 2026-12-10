import { completedProjects } from './completedProjects'

// Coordinates are OpenStreetMap named-place results for places identified in
// SSEB's project register. Pins represent the named town/landmark, not a
// surveyed project boundary. Projects without an identifiable mapped place are
// intentionally omitted rather than assigned guessed coordinates.
const locations = [
  {
    slug: 'bhavani-barrage-1',
    state: 'Tamil Nadu',
    district: 'Coimbatore',
    location: 'Mettupalayam',
    latitude: 11.3059363,
    longitude: 76.9356545,
    year: '2008',
    categories: ['Hydro Power', 'Mechanical Engineering', 'Electrical Engineering'],
  },
  {
    slug: 'amaravathy_dam',
    state: 'Tamil Nadu',
    district: 'Tiruppur',
    location: 'Amaravathi Dam',
    latitude: 10.4181253,
    longitude: 77.2645146,
    categories: ['Hydro Power', 'Mechanical Engineering', 'Electrical Engineering'],
  },
  {
    slug: 'bobba-power-project',
    state: 'Karnataka',
    district: 'Dakshina Kannada',
    location: 'Moodbidri',
    latitude: 13.0683654,
    longitude: 74.9947146,
    year: '2005',
    categories: ['Hydro Power', 'Mechanical Engineering', 'Electrical Engineering'],
  },
  {
    slug: 'sathanur_dam',
    state: 'Tamil Nadu',
    district: 'Tiruvannamalai',
    location: 'Sathanur Dam',
    latitude: 12.1832266,
    longitude: 78.8503106,
    categories: ['Hydro Power', 'Mechanical Engineering', 'Electrical Engineering'],
  },
  {
    slug: 'kanva-reservoir-project',
    state: 'Karnataka',
    district: 'Ramanagara',
    location: 'Kanva Reservoir',
    latitude: 12.7366855,
    longitude: 77.2041779,
    year: '2007',
    categories: ['Mechanical Engineering', 'Civil Engineering'],
  },
  {
    slug: 'bhavanisagar-right-bank-canel',
    state: 'Tamil Nadu',
    district: 'Erode',
    location: 'Bhavanisagar',
    latitude: 11.4343473,
    longitude: 77.0661172,
    categories: ['Hydro Power', 'Mechanical Engineering', 'Electrical Engineering'],
  },
  {
    slug: 'maravakandy-project-1x0-65-mw',
    state: 'Tamil Nadu',
    district: 'Nilgiris',
    location: 'Masinagudi',
    latitude: 11.5682904,
    longitude: 76.6389659,
    categories: ['Hydro Power', 'Mechanical Engineering', 'Electrical Engineering'],
  },
  {
    slug: 'mordana-reservoir-project',
    state: 'Tamil Nadu',
    district: 'Vellore',
    location: 'Gudiyatham',
    latitude: 12.9485676,
    longitude: 78.8705336,
    categories: ['Mechanical Engineering', 'Civil Engineering'],
  },
  {
    slug: 'national-dairy-development',
    state: 'Tamil Nadu',
    district: 'Erode',
    location: 'Chithode',
    latitude: 11.3954841,
    longitude: 77.6580812,
    categories: ['Civil Engineering'],
  },
  {
    slug: 'police-quarters',
    state: 'Tamil Nadu',
    district: 'Erode',
    location: 'Chithode',
    latitude: 11.3954841,
    longitude: 77.6580812,
    categories: ['Civil Engineering'],
  },
  {
    slug: 'mettur-barrage-vi-2x15-mw',
    state: 'Tamil Nadu',
    district: 'Salem',
    location: 'Mettur Dam',
    latitude: 11.8034926,
    longitude: 77.8060776,
    categories: ['Hydro Power', 'Mechanical Engineering', 'Electrical Engineering'],
  },
  {
    slug: 'Kodungaiyur-canel',
    state: 'Tamil Nadu',
    district: 'Chennai',
    location: 'Kodungaiyur, Chennai',
    latitude: 13.1353775,
    longitude: 80.2452936,
    year: '2010',
    categories: ['Civil Engineering'],
  },
  {
    slug: 'Storm-Water-Drain-Department-Chennai',
    state: 'Tamil Nadu',
    district: 'Chennai',
    location: 'Nungambakkam, Chennai',
    latitude: 13.0620626,
    longitude: 80.240487,
    year: '2010',
    categories: ['Civil Engineering'],
  },
  {
    slug: 'Virugambakkam-and-Arumbakkam',
    state: 'Tamil Nadu',
    district: 'Chennai',
    location: 'Virugambakkam, Chennai',
    latitude: 13.052264,
    longitude: 80.1916925,
    categories: ['Civil Engineering'],
  },
  {
    slug: 'civil-works-of-bhoothathankettu-small-hydro-electric-project-kseb',
    state: 'Kerala',
    district: 'Ernakulam',
    location: 'Bhoothathankettu',
    latitude: 10.1354471,
    longitude: 76.6618252,
    categories: ['Hydro Power', 'Mechanical Engineering', 'Electrical Engineering'],
  },
  {
    slug: 'pillur-reservoir',
    state: 'Tamil Nadu',
    district: 'Coimbatore',
    location: 'Pillur Dam',
    latitude: 11.2598958,
    longitude: 76.8058895,
    categories: ['Civil Engineering', 'Mechanical Engineering'],
  },
]

const yearBySlug = Object.fromEntries(locations.map(({ slug, year }) => [slug, year ?? null]))

export const projectLocations = locations.flatMap((location) => {
  const project = completedProjects.find((entry) => entry.slug === location.slug)
  if (!project) return []

  const scope =
    project.category === 'hydro'
      ? ['Design', 'Manufacture', 'Supply', 'Erection', 'Testing', 'Commissioning']
      : project.category === 'dam'
        ? ['Design', 'Manufacture', 'Supply', 'Erection', 'Associated civil works']
        : project.category === 'water'
          ? ['Civil works', 'Hydro-mechanical works', 'Associated structures']
          : ['Foundations', 'Superstructure', 'Drainage', 'Finishing works']

  return [{
    id: project.slug,
    slug: project.slug,
    name: project.title,
    category: location.categories[0],
    categories: location.categories,
    state: location.state,
    district: location.district,
    location: location.location,
    latitude: location.latitude,
    longitude: location.longitude,
    client: project.department || null,
    year: yearBySlug[project.slug],
    description: project.description,
    scope,
    image: project.cover,
    status: 'Completed',
    detailTo: `/projects/completed-projects/${project.slug}`,
  }]
})

export const projectMapCategories = [
  'All Projects',
  'Hydro Power',
  'Solar Energy',
  'Civil Engineering',
  'Mechanical Engineering',
  'Electrical Engineering',
]
