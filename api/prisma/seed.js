const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
    console.log("Starting database seeding...");

    // Create the four genres
    const genreNames = [
        "Fiction",
        "Science",
        "History",
        "Technology",
    ];

    const genres = {};

    for (const name of genreNames) {
        genres[name] = await prisma.genre.upsert({
            where: { name },
            update: {},
            create: { name },
        });
    }

    // Create 15 books
    const books = [
        {
            title: "The Hobbit",
            author: "J.R.R. Tolkien",
            isbn: "9780547928227",
            genre: "Fiction",
            publishedAt: new Date("1937-09-21"),
        },
        {
            title: "1984",
            author: "George Orwell",
            isbn: "9780451524935",
            genre: "Fiction",
            publishedAt: new Date("1949-06-08"),
        },
        {
            title: "Pride and Prejudice",
            author: "Jane Austen",
            isbn: "9780141439518",
            genre: "Fiction",
            publishedAt: new Date("1813-01-28"),
        },
        {
            title: "To Kill a Mockingbird",
            author: "Harper Lee",
            isbn: "9780061120084",
            genre: "Fiction",
            publishedAt: new Date("1960-07-11"),
        },
        {
            title: "The Great Gatsby",
            author: "F. Scott Fitzgerald",
            isbn: "9780743273565",
            genre: "Fiction",
            publishedAt: new Date("1925-04-10"),
        },
        {
            title: "Sapiens",
            author: "Yuval Noah Harari",
            isbn: "9780062316097",
            genre: "History",
            publishedAt: new Date("2011-01-01"),
        },
        {
            title: "A Brief History of Time",
            author: "Stephen Hawking",
            isbn: "9780553380163",
            genre: "Science",
            publishedAt: new Date("1988-04-01"),
        },
        {
            title: "The Diary of a Young Girl",
            author: "Anne Frank",
            isbn: "9780553296983",
            genre: "History",
            publishedAt: new Date("1947-06-25"),
        },
        {
            title: "Educated",
            author: "Tara Westover",
            isbn: "9780399590504",
            genre: "History",
            publishedAt: new Date("2018-02-20"),
        },
        {
            title: "The Innovators",
            author: "Walter Isaacson",
            isbn: "9781476708690",
            genre: "Technology",
            publishedAt: new Date("2014-10-07"),
        },
        {
            title: "Clean Code",
            author: "Robert C. Martin",
            isbn: "9780132350884",
            genre: "Technology",
            publishedAt: new Date("2008-08-01"),
        },
        {
            title: "The Pragmatic Programmer",
            author: "Andrew Hunt and David Thomas",
            isbn: "9780135957059",
            genre: "Technology",
            publishedAt: new Date("2019-09-13"),
        },
        {
            title: "Designing Data-Intensive Applications",
            author: "Martin Kleppmann",
            isbn: "9781449373320",
            genre: "Technology",
            publishedAt: new Date("2017-03-16"),
        },
        {
            title: "Introduction to Algorithms",
            author: "Thomas H. Cormen and others",
            isbn: "9780262046305",
            genre: "Technology",
            publishedAt: new Date("2022-04-05"),
        },
        {
            title: "The Code Book",
            author: "Simon Singh",
            isbn: "9780385495325",
            genre: "Science",
            publishedAt: new Date("1999-08-19"),
        },
    ];

    for (const book of books) {
        const { genre, ...bookData } = book;

        await prisma.book.upsert({
            where: { isbn: book.isbn },
            update: {
                ...bookData,
                genreId: genres[genre].id,
            },
            create: {
                ...bookData,
                genreId: genres[genre].id,
            },
        });
    }

    console.log("Seeding completed successfully!");
    console.log(`Genres processed: ${genreNames.length}`);
    console.log(`Books processed: ${books.length}`);
}

main()
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });