import { Tenant } from '@/types'

export const TENANTS: Record<string, Tenant> = {
  // Educational Institutions
  uta: {
    id: 'uta',
    name: 'University of Texas at Arlington',
    type: 'education',
    primaryColor: '#0064B0',
    secondaryColor: '#FF8200',
  },
  utd: {
    id: 'utd',
    name: 'University of Texas at Dallas',
    type: 'education',
    primaryColor: '#C75B12',
    secondaryColor: '#008542',
  },
  unt: {
    id: 'unt',
    name: 'University of North Texas',
    type: 'education',
    primaryColor: '#00853E',
    secondaryColor: '#FFFFFF',
  },
  tcc: {
    id: 'tcc',
    name: 'Tarrant County College',
    type: 'education',
    primaryColor: '#003087',
    secondaryColor: '#E31C3D',
  },
  dcc: {
    id: 'dcc',
    name: 'Dallas County Community College',
    type: 'education',
    primaryColor: '#C8102E',
    secondaryColor: '#003087',
  },
  
  // Housing Complexes
  arlie: {
    id: 'arlie',
    name: 'The Arlie',
    type: 'housing',
    primaryColor: '#2C5F2D',
    secondaryColor: '#97BC62',
  },
  campus_edge: {
    id: 'campus_edge',
    name: 'Campus Edge',
    type: 'housing',
    primaryColor: '#1E3A8A',
    secondaryColor: '#60A5FA',
  },
  centennial: {
    id: 'centennial',
    name: 'Centennial Court',
    type: 'housing',
    primaryColor: '#7C2D12',
    secondaryColor: '#FB923C',
  },
  meadow_run: {
    id: 'meadow_run',
    name: 'Meadow Run',
    type: 'housing',
    primaryColor: '#065F46',
    secondaryColor: '#34D399',
  },
}

export const EDUCATION_TENANTS = Object.values(TENANTS).filter(t => t.type === 'education')
export const HOUSING_TENANTS = Object.values(TENANTS).filter(t => t.type === 'housing')
