import type { Property, Tenant, Document } from './types';

const tenants: Tenant[] = [
  {
    id: 't1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '555-123-4567',
    lease: { startDate: '2023-08-01', endDate: '2024-07-31', rent: 2200 },
    propertyId: 'p1',
  },
  {
    id: 't2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '555-987-6543',
    lease: { startDate: '2023-06-15', endDate: '2024-06-14', rent: 1850 },
    propertyId: 'p2',
  },
  {
    id: 't3',
    name: 'The Millers',
    email: 'millers@example.com',
    phone: '555-321-7654',
    lease: { startDate: '2024-01-01', endDate: '2024-12-31', rent: 3100 },
    propertyId: 'p3',
  },
  {
    id: 't4',
    name: 'Carlos Gomez',
    email: 'carlos.g@example.com',
    phone: '555-456-1239',
    lease: { startDate: '2023-11-01', endDate: '2024-10-31', rent: 1600 },
    propertyId: 'p4',
  },
    {
    id: 't5',
    name: 'Samantha Bee',
    email: 's.bee@example.com',
    phone: '555-555-5555',
    lease: { startDate: '2023-09-01', endDate: '2024-08-31', rent: 2500 },
    propertyId: 'p5',
  },
];

const properties: Property[] = [
  {
    id: 'p1',
    address: {
      street: '123 Maple St',
      city: 'Springfield',
      state: 'IL',
      zip: '62704',
    },
    imageUrl: 'https://picsum.photos/seed/prop1/600/400',
    imageHint: 'modern house',
    type: 'Single Family',
    tenantId: 't1',
    financials: {
      monthlyIncome: 2200,
      monthlyExpenses: 1500,
      ytdIncome: 15400,
      ytdExpenses: 10500,
      incomeHistory: [
        { month: 'Jan', income: 2200, expenses: 1450 },
        { month: 'Feb', income: 2200, expenses: 1600 },
        { month: 'Mar', income: 2200, expenses: 1550 },
        { month: 'Apr', income: 2200, expenses: 1500 },
        { month: 'May', income: 2200, expenses: 1700 },
        { month: 'Jun', income: 2200, expenses: 1520 },
      ],
    },
    documents: [
      { id: 'd1', name: 'Lease_Agreement_Maple.pdf', type: 'Lease', uploadDate: '2023-07-20', url: '#' },
      { id: 'd2', name: 'Inspection_Report_Maple.pdf', type: 'Inspection Report', uploadDate: '2023-07-15', url: '#' },
    ],
  },
  {
    id: 'p2',
    address: {
      street: '456 Oak Ave, Unit 3B',
      city: 'Metropolis',
      state: 'NY',
      zip: '10001',
    },
    imageUrl: 'https://picsum.photos/seed/prop2/600/400',
    imageHint: 'apartment building',
    type: 'Condo',
    tenantId: 't2',
    financials: {
      monthlyIncome: 1850,
      monthlyExpenses: 1100,
      ytdIncome: 12950,
      ytdExpenses: 7700,
      incomeHistory: [
        { month: 'Jan', income: 1850, expenses: 1050 },
        { month: 'Feb', income: 1850, expenses: 1100 },
        { month: 'Mar', income: 1850, expenses: 1200 },
        { month: 'Apr', income: 1850, expenses: 1150 },
        { month: 'May', income: 1850, expenses: 1080 },
        { month: 'Jun', income: 1850, expenses: 1120 },
      ],
    },
    documents: [
      { id: 'd3', name: 'Lease_3B_Oak.pdf', type: 'Lease', uploadDate: '2023-06-10', url: '#' },
    ],
  },
  {
    id: 'p3',
    address: {
      street: '789 Pine Ln',
      city: 'Green Valley',
      state: 'CA',
      zip: '90210',
    },
    imageUrl: 'https://picsum.photos/seed/prop3/600/400',
    imageHint: 'suburban home',
    type: 'Single Family',
    tenantId: 't3',
    financials: {
      monthlyIncome: 3100,
      monthlyExpenses: 1900,
      ytdIncome: 21700,
      ytdExpenses: 13300,
      incomeHistory: [
        { month: 'Jan', income: 3100, expenses: 1850 },
        { month: 'Feb', income: 3100, expenses: 1950 },
        { month: 'Mar', income: 3100, expenses: 2000 },
        { month: 'Apr', income: 3100, expenses: 1800 },
        { month: 'May', income: 3100, expenses: 1920 },
        { month: 'Jun', income: 3100, expenses: 1880 },
      ],
    },
    documents: [
      { id: 'd4', name: 'Pine_Lane_Lease.pdf', type: 'Lease', uploadDate: '2023-12-20', url: '#' },
      { id: 'd5', name: 'Home_Warranty.pdf', type: 'Contract', uploadDate: '2024-01-05', url: '#' },
    ],
  },
  {
    id: 'p4',
    address: {
      street: '101 Birch Rd',
      city: 'Pleasantville',
      state: 'TX',
      zip: '73301',
    },
    imageUrl: 'https://picsum.photos/seed/prop4/600/400',
    imageHint: 'cozy duplex',
    type: 'Townhouse',
    tenantId: 't4',
     financials: {
      monthlyIncome: 1600,
      monthlyExpenses: 950,
      ytdIncome: 11200,
      ytdExpenses: 6650,
      incomeHistory: [
        { month: 'Jan', income: 1600, expenses: 900 },
        { month: 'Feb', income: 1600, expenses: 1000 },
        { month: 'Mar', income: 1600, expenses: 920 },
        { month: 'Apr', income: 1600, expenses: 980 },
        { month: 'May', income: 1600, expenses: 950 },
        { month: 'Jun', income: 1600, expenses: 900 },
      ],
    },
    documents: [
       { id: 'd6', name: 'Birch_Lease.pdf', type: 'Lease', uploadDate: '2023-10-15', url: '#' },
    ],
  },
  {
    id: 'p5',
    address: {
      street: '210 Elm Street Plaza',
      city: 'Rivertown',
      state: 'FL',
      zip: '33101',
    },
    imageUrl: 'https://picsum.photos/seed/prop5/600/400',
    imageHint: 'apartment complex',
    type: 'Multi-Family',
    tenantId: 't5',
     financials: {
      monthlyIncome: 2500,
      monthlyExpenses: 1600,
      ytdIncome: 17500,
      ytdExpenses: 11200,
      incomeHistory: [
        { month: 'Jan', income: 2500, expenses: 1550 },
        { month: 'Feb', income: 2500, expenses: 1650 },
        { month: 'Mar', income: 2500, expenses: 1600 },
        { month: 'Apr', income: 2500, expenses: 1700 },
        { month: 'May', income: 2500, expenses: 1500 },
        { month: 'Jun', income: 2500, expenses: 1600 },
      ],
    },
    documents: [
       { id: 'd7', name: 'Elm_St_Lease.pdf', type: 'Lease', uploadDate: '2023-08-20', url: '#' },
    ],
  },
];

const documents: Document[] = properties.flatMap(p => p.documents);

export function getProperties(): Property[] {
  return properties;
}

export function getPropertyById(id: string): Property | undefined {
  return properties.find(p => p.id === id);
}

export function getTenants(): Tenant[] {
  return tenants;
}

export function getTenantById(id: string): Tenant | undefined {
    return tenants.find(t => t.id === id);
}

export function getDocuments(): Document[] {
    return documents;
}

export function getPortfolioFinancialSummary() {
    const totalYTDIncome = properties.reduce((acc, p) => acc + p.financials.ytdIncome, 0);
    const totalYTDExpenses = properties.reduce((acc, p) => acc + p.financials.ytdExpenses, 0);
    const totalYTDCashflow = totalYTDIncome - totalYTDExpenses;
    const occupancyRate = (tenants.length / properties.length) * 100;

    return {
        totalYTDIncome,
        totalYTDExpenses,
        totalYTDCashflow,
        occupancyRate
    };
}
