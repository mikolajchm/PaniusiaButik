import { Injectable, signal } from '@angular/core';
import { Product } from '../models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly allProducts: Product[] = [
      // Kobiety
    { id: 1, name: 'Elegancka sukienka', category: 'Kobiety', price: 299.99, imageUrl: 'src/assets/images/kobieta1.jpg', description: 'Jedwabna sukienka na specjalne okazje.' },
    { id: 2, name: 'Skórzana torebka', category: 'Kobiety', price: 450.00, imageUrl: 'src/assets/images/kobieta2.jpg', description: 'Klasyczna torebka ze skóry naturalnej.' },
    { id: 3, name: 'Wełniany płaszcz', category: 'Kobiety', price: 899.99, imageUrl: 'src/assets/images/kobieta3.jpg', description: 'Ciepły i stylowy płaszcz na zimę.' },
    { id: 4, name: 'Jeansy skinny', category: 'Kobiety', price: 199.50, imageUrl: 'src/assets/images/kobieta1.jpg', description: 'Idealnie dopasowane jeansy.' },
    { id: 5, name: 'Zamszowe botki', category: 'Kobiety', price: 349.00, imageUrl: 'src/assets/images/kobieta1.jpg', description: 'Eleganckie botki na obcasie.' },

    // Mężczyźni
    { id: 6, name: 'Koszula w kratę', category: 'Mężczyźni', price: 179.99, imageUrl: 'src/assets/images/mezczyzna1.jpg', description: 'Bawełniana koszula o kroju slim fit.' },
    { id: 7, name: 'Skórzany pasek', category: 'Mężczyźni', price: 120.00, imageUrl: 'src/assets/images/mezczyzna2.jpg', description: 'Elegancki pasek do garnituru.' },
    { id: 8, name: 'Sportowe buty', category: 'Mężczyźni', price: 399.99, imageUrl: 'src/assets/images/mezczyzna3.jpg', description: 'Wygodne buty do biegania i na co dzień.' },
    { id: 9, name: 'Zegarek klasyczny', category: 'Mężczyźni', price: 999.00, imageUrl: 'src/assets/images/mezczyzna1.jpg', description: 'Stylowy zegarek z bransoletą.' },
    { id: 10, name: 'Jeansy regular fit', category: 'Mężczyźni', price: 220.00, imageUrl: 'src/assets/images/mezczyzna2.jpg', description: 'Klasyczne jeansy na każdą okazję.' },
    // Dzieci
    { id: 11, name: 'Bawełniane body', category: 'Dzieci', price: 49.99, imageUrl: 'src/assets/images/dziecko1.jpg', description: 'Miękkie body dla niemowląt.' },
    { id: 12, name: 'Kolorowa bluza', category: 'Dzieci', price: 89.00, imageUrl: 'src/assets/images/dziecko2.jpg', description: 'Bluza z kapturem i nadrukiem.' },
    { id: 13, name: 'Spodnie dresowe', category: 'Dzieci', price: 79.99, imageUrl: 'src/assets/images/dziecko1.jpg', description: 'Wygodne spodnie do zabawy.' },
    { id: 14, name: 'Czapka zimowa', category: 'Dzieci', price: 39.00, imageUrl: 'src/assets/images/dziecko2.jpg', description: 'Ciepła czapka z pomponem.' },
    { id: 15, name: 'Trampki', category: 'Dzieci', price: 129.00, imageUrl: 'src/assets/images/dziecko1.jpg', description: 'Lekkie i modne trampki.' },
    // Nowości
    { id: 16, name: 'Lniana marynarka', category: 'Nowości', price: 450.00, imageUrl: 'src/assets/images/mezczyzna2.jpg', description: 'Idealna na lato, lekka marynarka.' },
    { id: 17, name: 'Okulary przeciwsłoneczne', category: 'Nowości', price: 250.00, imageUrl: 'src/assets/images/kobieta3.jpg', description: 'Nowa kolekcja okularów z filtrem UV.' },
    { id: 18, name: 'Jedwabna apaszka', category: 'Nowości', price: 150.00, imageUrl: 'src/assets/images/kobieta1.jpg', description: 'Kolorowa apaszka jako dodatek.' },
    { id: 19, name: 'Letnie sandały', category: 'Nowości', price: 280.00, imageUrl: 'src/assets/images/mezczyzna1.jpg', description: 'Wygodne sandały na płaskiej podeszwie.' },
    { id: 20, name: 'Plecak miejski', category: 'Nowości', price: 320.00, imageUrl: 'src/assets/images/kobieta2.jpg', description: 'Funkcjonalny plecak na laptopa.' },
    // Wyprzedaże
    { id: 21, name: 'T-shirt z nadrukiem', category: 'Wyprzedaże', price: 49.99, imageUrl: 'src/assets/images/dziecko1.jpg', description: 'Ostatnie sztuki popularnego T-shirtu.' },
    { id: 22, name: 'Krótkie spodenki', category: 'Wyprzedaże', price: 79.00, imageUrl: 'src/assets/images/mezczyzna2.jpg', description: 'Jeansowe spodenki w obniżonej cenie.' },
    { id: 23, name: 'Sweter kaszmirowy', category: 'Wyprzedaże', price: 399.00, imageUrl: 'src/assets/images/kobieta3.jpg', description: 'Luksusowy sweter z kaszmiru.' },
    { id: 24, name: 'Sukienka letnia', category: 'Wyprzedaże', price: 129.99, imageUrl: 'src/assets/images/kobieta1.jpg', description: 'Zwiewna sukienka w kwiaty.' },
    { id: 25, name: 'Kapelusz słomkowy', category: 'Wyprzedaże', price: 59.00, imageUrl: 'src/assets/images/kobieta2.jpg', description: 'Idealny na plażę i wakacje.' },
  ];
  
  products = signal<Product[]>(this.allProducts);

  getProductsByCategory(category: string): Product[] {
    return this.products().filter(p => p.category === category);
  }
}
