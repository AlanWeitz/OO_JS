class Veiculo {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    ligar() {
        console.log(`${this.marca} ${this.modelo} está ligado.`);
    }

    desligar() {
        console.log(`${this.marca} ${this.modelo} foi desligado.`);
    }
}

class Carro extends Veiculo {
    abrirPortaMalas() {
        console.log(`O porta-malas do ${this.marca} ${this.modelo} foi aberto.`);
    }
}

class Moto extends Veiculo {
    empinar() {
        console.log(`A moto ${this.marca} ${this.modelo} está empinando!`);
    }
}

const carro1 = new Carro("Toyota", "Corolla", 2020);
const carro2 = new Carro("Chevrolet", "Onix", 2022);
const moto1 = new Moto("Honda", "CB 500", 2021);

carro1.ligar();
carro1.abrirPortaMalas();

carro2.ligar();
carro2.desligar();

moto1.ligar();
moto1.empinar();