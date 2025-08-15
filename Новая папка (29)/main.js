class Product {
  constructor(name, price, quantity) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }

  getTotalPrice() {
    return this.price * this.quantity;
  }

  info() {
    console.log(`Товар: ${this.name}, Цена: ${this.price}, Кол-во: ${this.quantity}, Итого: ${this.getTotalPrice()}`);
  }
}

// Создание товаров и вывод информации
const p1 = new Product("iPhone", 1000, 3);
const p2 = new Product("Samsung Galaxy", 800, 2);

p1.info(); // Товар: iPhone, Цена: 1000, Кол-во: 3, Итого: 3000
p2.info(); // Товар: Samsung Galaxy, Цена: 800, Кол-во: 2, Итого: 1600
class User {
  constructor(name) {
    this.name = name;
  }

  sayHello() {
    console.log(`Привет, я ${this.name}`);
  }
}

class Admin extends User {
  #password;

  sayHello() {
    console.log(`Здравствуйте, я админ ${this.name}`);
  }

  setPassword(password) {
    if (password.length >= 6) {
      this.#password = password;
    } else {
      console.log("Пароль слишком короткий");
    }
  }

  checkPassword(pass) {
    return pass === this.#password;
  }
}

// Примеры использования
const u = new User("Tom");
u.sayHello(); // Привет, я Tom

const a = new Admin("Aibek");
a.sayHello(); // Здравствуйте, я админ Aibek
a.setPassword("12345"); // слишком короткий
a.setPassword("admin123");
console.log(a.checkPassword("admin123")); // true
console.log(a.checkPassword("wrong"));    // false