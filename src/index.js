import templateProducts from './templates/products.hbs';
import { products as productsData } from "./data";

const container = document.getElementById("products-container");
const markup = templateProducts(productsData);
container.innerHTML = markup;