let books = [
 {title: "Atomic Habits", author: "James Clear", year: 2018, rating: 4.8},
 {title: "The Alchemist", author: "Paulo Coelho", year: 1988, rating: 4.6},
 {title: "1984", author: "George Orwell", year: 1949, rating: 4.7},
 {title: "Clean Code", author: "Robert Martin", year: 2008, rating: 4.4},
 {title: "Deep Work", author: "Cal Newport", year: 2016, rating: 4.5}
];

let titles = books.map(book => book.title);
console.log("Book titles:", titles);

let highRated = books.filter(book => book.rating >= 4.5);
console.log("Books with rating >= 4.5:", highRated);