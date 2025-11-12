export type UserRole = 'student' | 'resident' | 'admin'

export type TenantType = 'education' | 'housing'

export interface Tenant {
  id: string
  name: string
  type: TenantType
  logo?: string
  primaryColor: string
  secondaryColor: string
}

export interface UserProfile {
  id: string
  email: string
  role: UserRole
  tenantId: string
  fullName?: string
  createdAt: string
  updatedAt: string
}

export interface Listing {
  id: string
  title: string
  description: string
  category: string
  price: number
  images: string[]
  location: string
  sellerId: string
  tenantId: string
  status: 'active' | 'pending' | 'sold' | 'flagged'
  createdAt: string
  updatedAt: string
}

export interface Transaction {
  id: string
  listingId: string
  buyerId: string
  sellerId: string
  amount: number
  status: 'pending' | 'held' | 'completed' | 'cancelled'
  stripePaymentIntentId?: string
  otp?: string
  createdAt: string
  updatedAt: string
}

export interface Message {
  id: string
  listingId: string
  senderId: string
  receiverId: string
  content: string
  read: boolean
  createdAt: string
}
