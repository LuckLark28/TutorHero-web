export interface Wallet {
  id: string
  timeUpdated: number
  balance: string
}

export interface Card {
  cardNumber: string
  cardHolder: string
  expires: string
}
