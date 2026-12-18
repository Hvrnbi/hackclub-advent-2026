import { App } from "@slack/bolt";
import { config } from "dotenv";

config();


const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Hello <@${event.user}>! Welcome to Harupi's library. Feel free to talk about anything you want, feel even more free to speak about books, but don't speak too loud !`);
        }
    });

    app.message(/^[A-Z~!@#$%^&*()_+\-=\[\] {};\':"\\|,.<>\/?]+$/, async ({context, event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`shhhhh, no need to scream 😠`);
        }
    });

    app.command('/next-read', async ({ack, respond}) => {
        await ack();

        var book = randomBook(books);
        await respond(`${book}`);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("The slack bot is running !");
})();



// Code inspired by https://www.npmjs.com/package/random-book?activeTab=code

type Book = {
    name: string;
    author: string;
}

const books: Book[] = [
  {
    name: "In Search of Lost Time",
    author: "Marcel Proust"
  },
  {
    name: "Don Quixote",
    author: "Miguel de Cervantes"
  },
  {
    name: "One Hundred Years of Solitude",
    author: "Gabriel Garcia Marquez"
  },
  {
    name: "The Great Gatsby",
    author: "F. Scott Fitzgerald"
  },
  {
    name: "Moby Dick",
    author: "Herman Melville"
  },
  {
    name: "War and Peace",
    author: "Leo Tolstoy"
  },
  {
    name: "Hamlet",
    author: "William Shakespeare"
  },
  {
    name: "The Odyssey",
    author: "Homer"
  },
  {
    name: "Madame Bovary",
    author: "Gustave Flaubert"
  },
  {
    name: "The Divine Comedy",
    author: "Dante Alighieri"
  },
  {
    name: "Pride and Prejudice",
    author: "Jane Austen"
  },
  {
    name: "The battles in the desert",
    author: "Jose Emilio Pacheco"
  },
  {
    name: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll"
  },
  {
    name: "Heart of Darkness",
    author: "Joseph Conrad"
  },
  {
    name: "Nineteen Eighty Four",
    author: "George Orwell"
  },
  {
    name: "The Grapes of Wrath",
    author: "John Steinbeck"
  },
  {
    name: "The Adventures of Tom Sawyer",
    author: "Mark Twain"
  },
  {
    name: "Gulliver's Travels",
    author: "Jonathan Swift"
  },
  {
    name: "Mrs. Dalloway",
    author: "Virginia Woolf"
  },
  {
    name: "The Lord of the Rings",
    author: "J. R. R. Tolkien"
  },
  {
    name: "Les Misérables",
    author: "Victor Hugo"
  },
  {
    name: "The Color Purple",
    author: "Alice Walker"
  },
  {
    name: "Charlotte's Web",
    author: "E. B. White"
  },
  {
    name: "Of Mice and Men",
    author: "John Steinbeck"
  },
  {
    name: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry"
  },
]

const randomBook = (books: Book[]) => {
    let n = Math.floor(Math.random() * books.length)
    let name = books[n].name
    let author = books[n].author

    return name + ' by ' + author
}

export default { randomBook }

