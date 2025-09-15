
export interface Product {
    description: string;
    price: number;
}

const phone: Product={
    description: 'Nokia A1',
    price: 150.0
}
const table: Product={
    description: 'iPad Air',
    price: 250.0
}

interface TaxCalculationOption{
    tax:number;
    products:Product[];

}

// function taxCalculation( option: TaxCalculationOption): [number, number]{
// function taxCalculation( { tax, products }: TaxCalculationOption): [number, number]{
export function taxCalculation( options: TaxCalculationOption): [number, number]{
    
    const {tax, products}= options;
    let total=0;

    products.forEach(({price}) =>{
        total += price;
    })
    return [total,total*tax]
};


const shoppingCart = [phone,table];
const tax = 0.15;

const [total, taxTotal] =taxCalculation({
    products: shoppingCart,
    tax: tax
});


const {description: descriptionPhone}=phone
const {price: pricePhone}=phone
const {description: descriptionTable}=table
const {price: priceTable}=table


// console.log('telefono',descriptionPhone);
// console.log('Precio telefono',pricePhone);
// console.log('table',descriptionTable);
// console.log('Precio table',priceTable);
// console.log('Productos',total);
// console.log('Tasas',taxTotal);





