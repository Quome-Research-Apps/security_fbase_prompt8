export type Property = {
  id: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  imageUrl: string;
  imageHint: string;
  type: 'Single Family' | 'Multi-Family' | 'Condo' | 'Townhouse';
  tenantId: string | null;
  financials: FinancialData;
  documents: Document[];
};

export type Tenant = {
  id: string;
  name: string;
  email: string;
  phone: string;
  lease: {
    startDate: string;
    endDate: string;
    rent: number;
  };
  propertyId: string;
};

export type FinancialData = {
  monthlyIncome: number;
  monthlyExpenses: number;
  ytdIncome: number;
  ytdExpenses: number;
  incomeHistory: { month: string; income: number; expenses: number }[];
};

export type Document = {
  id: string;
  name: string;
  type: 'Lease' | 'Contract' | 'Inspection Report' | 'Financial Statement';
  uploadDate: string;
  url: string;
};
