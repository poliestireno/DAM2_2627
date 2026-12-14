const precios = { perrito: 4, tortitas: 3, refresco: 2 };
const pedidos = [
{ cliente: "Angel", producto: "perrito", cantidad: 2 },
{ cliente: "Lucia", producto: "tortitas", cantidad: 1 },
{ cliente: "Angel", producto: "refresco", cantidad: 3 },
{ cliente: "Marta", producto: "perrito", cantidad: 1 }
];

const total = pedidos.map(p=> precios[p.producto]*p.cantidad)
.reduce((acc,n) => acc +n, 0);
console.log(total);

