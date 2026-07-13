export type CategoryId =
  | 'alimentacao'
  | 'transporte'
  | 'moradia'
  | 'lazer'
  | 'saude'
  | 'compras'
  | 'assinaturas'
  | 'salario'
  | 'investimentos'

export type Category = {
  id: CategoryId
  name: string
  color: string
}

export const categories: Category[] = [
  { id: 'alimentacao', name: 'Alimentação', color: 'oklch(0.82 0.13 90)' },
  { id: 'transporte', name: 'Transporte', color: 'oklch(0.75 0.12 220)' },
  { id: 'moradia', name: 'Moradia', color: 'oklch(0.7 0.17 22)' },
  { id: 'lazer', name: 'Lazer', color: 'oklch(0.78 0.1 300)' },
  { id: 'saude', name: 'Saúde', color: 'oklch(0.8 0.14 175)' },
  { id: 'compras', name: 'Compras', color: 'oklch(0.75 0.14 50)' },
  { id: 'assinaturas', name: 'Assinaturas', color: 'oklch(0.65 0.1 250)' },
  { id: 'salario', name: 'Salário', color: 'oklch(0.8 0.14 175)' },
  { id: 'investimentos', name: 'Investimentos', color: 'oklch(0.85 0.12 150)' },
]

export type Account = {
  id: string
  bank: string
  name: string
  type: 'corrente' | 'cartao'
  subtype: string
  balance: number
  color: string
  initials: string
  variant?: 'default' | 'glass'
  credit?: {
    limitTotal: number
    limitAvailable: number
    minimumPayment: number
    dueDate: string
  }
}

export const accounts: Account[] = [
  {
    id: 'nubank-conta',
    bank: 'Nubank',
    name: 'Conta Nubank',
    type: 'corrente',
    subtype: 'Conta corrente',
    balance: 8432.51,
    color: 'oklch(0.55 0.2 300)',
    initials: 'Nu',
  },
  {
    id: 'itau-conta',
    bank: 'Itaú',
    name: 'Conta Itaú',
    type: 'corrente',
    subtype: 'Conta corrente',
    balance: 3120.08,
    color: 'oklch(0.65 0.15 50)',
    initials: 'It',
  },
  {
    id: 'nubank-cartao',
    bank: 'Nubank',
    name: 'Cartão Nubank',
    type: 'cartao',
    subtype: 'Cartão de crédito',
    balance: -2318.44,
    color: 'oklch(0.55 0.2 300)',
    initials: 'Nu',
    credit: {
      limitTotal: 12000,
      limitAvailable: 9681.56,
      minimumPayment: 347.77,
      dueDate: '2026-07-18',
    },
  },
  {
    id: 'inter-cartao',
    bank: 'Inter',
    name: 'Cartão Inter',
    type: 'cartao',
    subtype: 'Cartão de crédito',
    balance: -864.9,
    color: 'oklch(0.7 0.15 50)',
    initials: 'In',
    credit: {
      limitTotal: 6500,
      limitAvailable: 5635.1,
      minimumPayment: 129.74,
      dueDate: '2026-07-25',
    },
  },
  {
    id: 'c6-cartao',
    bank: 'C6 Bank',
    name: 'Cartão C6 Carbon',
    type: 'cartao',
    subtype: 'Cartão de crédito',
    balance: -1547.2,
    color: 'oklch(0.85 0.14 175)',
    initials: 'C6',
    variant: 'glass',
    credit: {
      limitTotal: 18000,
      limitAvailable: 16452.8,
      minimumPayment: 232.08,
      dueDate: '2026-07-20',
    },
  },
]

export type Transaction = {
  id: string
  description: string
  amount: number
  date: string
  categoryId: CategoryId
  originalCategory: string
  accountId: string
  status: 'confirmada' | 'pendente'
  installment?: { current: number; total: number }
}

export const transactions: Transaction[] = [
  { id: 't1', description: 'Supermercado Pão de Açúcar', amount: -284.32, date: '2026-07-09', categoryId: 'alimentacao', originalCategory: 'GROCERIES', accountId: 'nubank-cartao', status: 'confirmada' },
  { id: 't2', description: 'Uber', amount: -23.9, date: '2026-07-09', categoryId: 'transporte', originalCategory: 'RIDE_SHARING', accountId: 'nubank-cartao', status: 'pendente' },
  { id: 't3', description: 'Salário — Acme Ltda', amount: 9500, date: '2026-07-05', categoryId: 'salario', originalCategory: 'PAYROLL', accountId: 'nubank-conta', status: 'confirmada' },
  { id: 't4', description: 'Netflix', amount: -55.9, date: '2026-07-05', categoryId: 'assinaturas', originalCategory: 'STREAMING', accountId: 'inter-cartao', status: 'confirmada' },
  { id: 't5', description: 'Aluguel', amount: -2400, date: '2026-07-05', categoryId: 'moradia', originalCategory: 'RENT', accountId: 'itau-conta', status: 'confirmada' },
  { id: 't6', description: 'iFood — Sushi Yama', amount: -98.5, date: '2026-07-04', categoryId: 'alimentacao', originalCategory: 'FOOD_DELIVERY', accountId: 'nubank-cartao', status: 'confirmada' },
  { id: 't7', description: 'Farmácia Droga Raia', amount: -67.24, date: '2026-07-03', categoryId: 'saude', originalCategory: 'PHARMACY', accountId: 'nubank-cartao', status: 'confirmada' },
  { id: 't8', description: 'Smart TV Samsung 55"', amount: -333.25, date: '2026-07-02', categoryId: 'compras', originalCategory: 'ELECTRONICS', accountId: 'nubank-cartao', status: 'confirmada', installment: { current: 3, total: 12 } },
  { id: 't9', description: 'Spotify', amount: -21.9, date: '2026-07-02', categoryId: 'assinaturas', originalCategory: 'STREAMING', accountId: 'inter-cartao', status: 'confirmada' },
  { id: 't10', description: 'Posto Shell', amount: -180, date: '2026-07-01', categoryId: 'transporte', originalCategory: 'GAS_STATION', accountId: 'itau-conta', status: 'confirmada' },
  { id: 't11', description: 'Rendimento CDB', amount: 132.44, date: '2026-07-01', categoryId: 'investimentos', originalCategory: 'INTEREST', accountId: 'nubank-conta', status: 'confirmada' },
  { id: 't12', description: 'Cinema Cinemark', amount: -76, date: '2026-06-28', categoryId: 'lazer', originalCategory: 'ENTERTAINMENT', accountId: 'nubank-cartao', status: 'confirmada' },
  { id: 't13', description: 'Padaria Bela Vista', amount: -34.7, date: '2026-06-27', categoryId: 'alimentacao', originalCategory: 'BAKERY', accountId: 'nubank-conta', status: 'confirmada' },
  { id: 't14', description: 'Academia SmartFit', amount: -119.9, date: '2026-06-26', categoryId: 'saude', originalCategory: 'GYM', accountId: 'inter-cartao', status: 'confirmada' },
  { id: 't15', description: 'Conta de luz — Enel', amount: -218.45, date: '2026-06-25', categoryId: 'moradia', originalCategory: 'UTILITIES', accountId: 'itau-conta', status: 'confirmada' },
  { id: 't16', description: 'Amazon — Livros', amount: -89.8, date: '2026-06-24', categoryId: 'compras', originalCategory: 'ONLINE_SHOPPING', accountId: 'nubank-cartao', status: 'confirmada' },
  { id: 't17', description: 'Freelance — Projeto web', amount: 1800, date: '2026-06-22', categoryId: 'salario', originalCategory: 'TRANSFER_IN', accountId: 'nubank-conta', status: 'confirmada' },
  { id: 't18', description: 'Restaurante Coco Bambu', amount: -215.6, date: '2026-06-21', categoryId: 'alimentacao', originalCategory: 'RESTAURANT', accountId: 'nubank-cartao', status: 'confirmada' },
  { id: 't19', description: '99 Táxi', amount: -31.5, date: '2026-06-20', categoryId: 'transporte', originalCategory: 'RIDE_SHARING', accountId: 'nubank-conta', status: 'confirmada' },
  { id: 't20', description: 'Internet — Vivo Fibra', amount: -129.99, date: '2026-06-18', categoryId: 'moradia', originalCategory: 'INTERNET', accountId: 'itau-conta', status: 'confirmada' },
  { id: 't21', description: 'Show — Ticket360', amount: -190, date: '2026-06-15', categoryId: 'lazer', originalCategory: 'EVENTS', accountId: 'inter-cartao', status: 'confirmada', installment: { current: 1, total: 3 } },
  { id: 't22', description: 'Consulta dermatologista', amount: -350, date: '2026-06-12', categoryId: 'saude', originalCategory: 'MEDICAL', accountId: 'nubank-cartao', status: 'confirmada' },
  { id: 't23', description: 'Salário — Acme Ltda', amount: 9500, date: '2026-06-05', categoryId: 'salario', originalCategory: 'PAYROLL', accountId: 'nubank-conta', status: 'confirmada' },
  { id: 't24', description: 'Aluguel', amount: -2400, date: '2026-06-05', categoryId: 'moradia', originalCategory: 'RENT', accountId: 'itau-conta', status: 'confirmada' },
  { id: 't25', description: 'Mercado Livre — Fone BT', amount: -159.9, date: '2026-06-03', categoryId: 'compras', originalCategory: 'ONLINE_SHOPPING', accountId: 'inter-cartao', status: 'confirmada' },
  { id: 't26', description: 'iFood — Burger King', amount: -54.8, date: '2026-06-02', categoryId: 'alimentacao', originalCategory: 'FOOD_DELIVERY', accountId: 'nubank-cartao', status: 'confirmada' },
  { id: 't27', description: 'Salário — Acme Ltda', amount: 9500, date: '2026-05-05', categoryId: 'salario', originalCategory: 'PAYROLL', accountId: 'nubank-conta', status: 'confirmada' },
  { id: 't28', description: 'Aluguel', amount: -2400, date: '2026-05-05', categoryId: 'moradia', originalCategory: 'RENT', accountId: 'itau-conta', status: 'confirmada' },
  { id: 't29', description: 'Viagem — Passagem GOL', amount: -880, date: '2026-05-14', categoryId: 'lazer', originalCategory: 'TRAVEL', accountId: 'nubank-cartao', status: 'confirmada', installment: { current: 2, total: 6 } },
  { id: 't30', description: 'Supermercado Carrefour', amount: -412.75, date: '2026-05-10', categoryId: 'alimentacao', originalCategory: 'GROCERIES', accountId: 'itau-conta', status: 'confirmada' },
]

export function getAccount(id: string) {
  return accounts.find((a) => a.id === id)
}

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id) as Category
}

export function getTransaction(id: string) {
  return transactions.find((t) => t.id === id)
}

export const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0)
