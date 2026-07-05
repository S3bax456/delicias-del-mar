export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "platos-a-la-carta",
    nombre: "Platos a la Carta",
    items: [
      {
        nombre: "Parihuela",
        descripcion: "Poderoso y sustancioso caldo concentrado de pescados y mariscos, el verdadero levanta muertos.",
        precio: "S/ 30.00 - S/ 35.00",
        imagen: ""
      },
      {
        nombre: "Sudado",
        descripcion: "Tradicional sudado de pescado preparado en sus propios jugos con tomate, cebolla y hierbas.",
        precio: "S/ 25.00 - S/ 30.00",
        imagen: ""
      },
      {
        nombre: "Jalea Mixta",
        descripcion: "Abundante porción de chicharrón de pescado y mariscos fritos al punto, acompañados de yucas y sarsa criolla.",
        precio: "S/ 35.00 - S/ 40.00",
        imagen: ""
      },
      {
        nombre: "Pescado Frito",
        descripcion: "Pescado frito dorado y crocante acompañado de guarnición clásica.",
        precio: "S/ 20.00 - S/ 25.00",
        imagen: ""
      },
      {
        nombre: "Chaufa de Mariscos",
        descripcion: "El clásico chaufa oriental fusionado con mixtura fresca de mariscos al wok.",
        precio: "S/ 25.00 - S/ 30.00",
        imagen: ""
      },
      {
        nombre: "Arroz con Mariscos",
        descripcion: "Arroz criollo graneado en salsa madre con frutos del mar.",
        precio: "S/ 25.00 - S/ 30.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón de Pescado",
        descripcion: "Trozos crujientes de pescado frito acompañados de sarsa y yuca.",
        precio: "S/ 25.00 - S/ 30.00",
        imagen: ""
      },
      {
        nombre: "Chicharrón de Pota",
        descripcion: "Económico y delicioso chicharrón de pota crocante.",
        precio: "S/ 15.00 - S/ 20.00 - S/ 25.00",
        imagen: ""
      },
      {
        nombre: "Chupe de Camarones",
        descripcion: "Sustancioso chupe tradicional con camarones enteros, huevo y toque de leche.",
        precio: "S/ 20.00 - S/ 25.00",
        imagen: ""
      },
      {
        nombre: "Leche de Tigre",
        descripcion: "Copa de puro concentrado de ceviche, picantita y refrescante.",
        precio: "S/ 15.00 - S/ 20.00 - S/ 25.00",
        imagen: ""
      },
      {
        nombre: "Chilcano",
        descripcion: "Caldo ligero de cabeza de pescado para asentar el estómago.",
        precio: "S/ 8.00 - S/ 10.00 - S/ 15.00",
        imagen: ""
      }
    ]
  },
  {
    id: "cebiches",
    nombre: "Cebiches",
    items: [
      {
        nombre: "Ceviche de Pescado",
        descripcion: "El clásico peruano: pescado fresco del día marinado en limón y ají limo.",
        precio: "S/ 18.00 - S/ 20.00",
        imagen: ""
      },
      {
        nombre: "Ceviche de Pescado + Chicharrón",
        descripcion: "Dúo invencible de ceviche de pescado fresco con porción de chicharrón.",
        precio: "S/ 18.00 - S/ 20.00",
        imagen: ""
      },
      {
        nombre: "Ceviche de Mixto",
        descripcion: "Ceviche de pescados y mariscos variados.",
        precio: "S/ 15.00 - S/ 20.00",
        imagen: ""
      },
      {
        nombre: "Ceviche de Mixto + Chicharrón",
        descripcion: "Ceviche con frutos del mar y pescado, acompañado de chicharrón.",
        precio: "S/ 15.00 - S/ 20.00",
        imagen: ""
      },
      {
        nombre: "Ceviche de Conchas Negras",
        descripcion: "Ceviche afrodisíaco de puro sabor a conchas negras norteñas.",
        precio: "S/ 20.00 - S/ 25.00",
        imagen: ""
      },
      {
        nombre: "Ceviche de Pota + Chicharrón",
        descripcion: "La opción carretillera: ceviche de pota y chicharrón crocante.",
        precio: "S/ 15.00 - S/ 20.00",
        imagen: ""
      }
    ]
  },
  {
    id: "trios-marinos",
    nombre: "Tríos Marinos",
    items: [
      {
        nombre: "Trio #1",
        descripcion: "Cebiche de pescado + Chicharrón de pota + Arroz con marisco o Chaufa de mariscos.",
        precio: "S/ 25.00 - S/ 30.00",
        imagen: ""
      },
      {
        nombre: "Trio #2",
        descripcion: "Cebiche de pescado + Chicharrón de pescado + Arroz con marisco o Chaufa de mariscos.",
        precio: "S/ 25.00 - S/ 30.00 - S/ 35.00",
        imagen: ""
      },
      {
        nombre: "Trio #3",
        descripcion: "Cebiche mixto + Chicharrón de pota + Arroz con mariscos o Chaufa de mariscos.",
        precio: "S/ 25.00 - S/ 30.00",
        imagen: ""
      }
    ]
  },
  {
    id: "duos-marinos",
    nombre: "Dúos Marinos",
    items: [
      {
        nombre: "Duo #1",
        descripcion: "Arroz con marisco o Chaufa de mariscos + Cebiche de pescado o mixto.",
        precio: "S/ 25.00 - S/ 30.00",
        imagen: ""
      },
      {
        nombre: "Duo #2",
        descripcion: "Arroz con marisco o Chaufa de mariscos + Cebiche de pota.",
        precio: "S/ 25.00 - S/ 30.00",
        imagen: ""
      },
      {
        nombre: "Duo #3",
        descripcion: "Arroz con marisco o Chaufa de mariscos + Ceviche de pescado.",
        precio: "S/ 25.00 - S/ 30.00",
        imagen: ""
      }
    ]
  },
  {
    id: "bebidas",
    nombre: "Bebidas",
    items: [
      {
        nombre: "Chicha o Maracuyá 1 LT",
        descripcion: "Jarra de 1 litro de refresco natural.",
        precio: "S/ 8.00",
        imagen: ""
      },
      {
        nombre: "Chicha o Maracuyá 1/2 LT",
        descripcion: "Media jarra de refresco natural.",
        precio: "S/ 4.00",
        imagen: ""
      },
      {
        nombre: "Chicha o Maracuyá 1 Vaso",
        descripcion: "Vaso personal de refresco.",
        precio: "S/ 2.00",
        imagen: ""
      },
      {
        nombre: "Inka Kola o Coca Cola (Pers)",
        descripcion: "Gaseosa presentación personal.",
        precio: "S/ 2.00",
        imagen: ""
      },
      {
        nombre: "Inka Kola Gordita",
        descripcion: "Gaseosa presentación gordita.",
        precio: "S/ 4.00",
        imagen: ""
      },
      {
        nombre: "Inka Kola o Coca Cola 1 LT",
        descripcion: "Gaseosa de 1 litro.",
        precio: "S/ 7.00",
        imagen: ""
      },
      {
        nombre: "Inka Kola 1 1/2 LT",
        descripcion: "Gaseosa presentación familiar de litro y medio.",
        precio: "S/ 10.00",
        imagen: ""
      }
    ]
  }
];
