
import { taxCalculation, type Product } from './06-function-destructuring';

const shoppingCart: Product[] = [
    {
        description: 'Nokia A1',
        price: 450.0
    },
    {
        description: 'iPad Air',
        price: 650.0
    }
];

// Tax = 0.15
const [ total, tax ] = taxCalculation({
    products: shoppingCart,
    tax: 0.15
});

console.log('Total:', total);
console.log('Tax:', tax);