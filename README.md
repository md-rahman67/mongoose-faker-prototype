# seed-fake-data

Generate fake data from your Mongoose models.

Writing sample data by hand takes time. This package reads your schema and makes data for tests, demos, and local development.

**Use `generateData()` to generate data without saving it, or `saveGenerateData()` to generate and save data to MongoDB. You must connect to MongoDB yourself.**

## Features

- 49 generators for names, emails, addresses, products, dates, images, currencies, file names, IP addresses, and more.
- Uses field names and schema types to choose values.
- Supports enums, string lengths, some regex patterns, and number ranges.
- Supports custom error message formats for Number and String constraints.
- Handles nested objects and arrays with custom lengths.
- Uses Mongoose defaults and validates each document.
- Can generate data or save it directly to MongoDB.

See the [generator guide](https://github.com/md-rahman67/seed-fake-data/blob/main/docs/generators.md) for generator names, aliases, default ranges, and detailed rules.

## Requirements and installation

Supported Node.js versions:

- Node.js 22.13.0 or later (22.x)
- Node.js 23.5.0 or later (23.x)
- Node.js 24.0.0 or later

The package uses Mongoose `^9.13.1`.

```sh
npm install seed-fake-data
```

If your app does not already have Mongoose installed, run `npm install mongoose@^9.13.1` too.

You only need MongoDB when saving data or using validators that require it.

## Quick start

Save this as `example.cjs` and run `node example.cjs`. No database is needed.

```js
const mongoose = require('mongoose');
const { generateData } = require('seed-fake-data');

const User = mongoose.model('User', new mongoose.Schema({
  name: String,
  email: String,
  age: { type: Number, min: 18, max: 60 }
}));

async function main() {
  const users = await generateData(User, 1);
  console.log(users);
}

main().catch(console.error);
```

Example output (your values will be different):

```js
[
  {
    name: 'Alex Smith',
    email: 'Alex.Smith@example.com',
    age: 28,
    _id: new ObjectId('507f1f77bcf86cd799439011')
  }
]
```

## API

### generateData()

`await generateData(model, count = 10, arrayLengths = {})`

Generates fake data and returns an array of objects. It does not save anything to MongoDB.

### saveGenerateData()

`await saveGenerateData(model, count = 10, arrayLengths = {})`

Generates fake data, saves it to MongoDB using `insertMany()`, and returns the saved documents.

Both functions use the same parameters:

| Parameter | Default | Description |
| --- | --- | --- |
| `model` | Required | Your Mongoose model. |
| `count` | `10` | Number of documents to generate. |
| `arrayLengths` | `{}` | Set custom lengths for array fields. |

Both functions are asynchronous, so use `await`.

A count of `0` returns an empty array. Invalid inputs or failed validation can cause an error.

## Save data to MongoDB

Using the same `mongoose` import and `User` model from the quick start, replace `main()` and its call with:

```js
const { saveGenerateData } = require('seed-fake-data');

async function seed() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/seed_demo');

    const users = await saveGenerateData(User, 10);
    console.log(`Saved ${users.length} users.`);
  } finally {
    await mongoose.disconnect();
  }
}

seed().catch(console.error);
```

This saves 10 users to your database. It does not clear existing data.

## Custom array lengths

Arrays get 3 items by default. Pass `0` for an empty array.

With the same imports, call this inside an async function:

```js
const Product = mongoose.model('Product', new mongoose.Schema({
  tags: [String],
  reviews: [{ name: String, rating: Number }]
}));

const products = await generateData(Product, 2, {
  tags: 0,
  reviews: 5
});
```

Each product has no tags and 5 reviews.

Schema defaults take priority over custom array lengths. Use dotted paths for nested arrays, such as `'products.category': 4`.

## Supported generators

The package includes **49 generators**. The original 45 generators cover names, emails, addresses, products, dates, jobs, and more.

Four new generators are also available:

- **Image URL:** `imageUrl`, `thumbnailUrl`, `coverImageUrl`
- **Currency Code:** `currencyCode`, `currency`, `paymentCurrency`
- **File Name:** `fileName`, `originalFileName`, `attachmentName`
- **IP Address:** `ipAddress`, `ip`, `clientIp`

These four generators work with `String` fields.

See the [generator guide](https://github.com/md-rahman67/seed-fake-data/blob/main/docs/generators.md) for more field names and aliases.

## Supported schema types

`String`, `Number`, `Boolean`, `Date`, and `mongoose.Schema.Types.ObjectId` are supported.

You can also use nested objects, embedded documents, and arrays of these types.

Supported constraints include:

- **Number:** `min`, `max`, and `enum`.
- **String:** `minlength`, `maxlength`, `enum`, and some `match` regex patterns.
- **Date:** Basic `min` and `max` support.

Number and String constraints also support custom error message formats:

```js
age: {
  type: Number,
  min: [18, 'Too young'],
  max: [60, 'Too old']
},

username: {
  type: String,
  minlength: [5, 'Too short'],
  maxlength: [15, 'Too long']
}
```

Field-name matching ignores case, underscores, hyphens, and spaces.

For example, `email` matches the email generator, but `emails` does not.

Schema defaults and some constraints take priority over field names.

## Important limitations

- Mongoose only. Unsupported schema types cannot be generated automatically.
- Unique values are not guaranteed, especially against existing database records. See the [full uniqueness limits](https://github.com/md-rahman67/seed-fake-data/blob/main/docs/generators.md#known-limitations).
- ObjectIds do not automatically link to existing records.
- Custom validators, complex regex patterns, or conflicting constraints can cause generation to fail.
- Fields are generated separately, so related values may not match.
- Passwords are sample strings, not hashes. Document save hooks do not run.

## Tests

From the repository, run:

```sh
npm install
npm test
```

Some tests require a local MongoDB connection.

## Credits

Built with [Faker.js](https://fakerjs.dev/). Thanks to Faker.js and its open-source contributors.

## License

[MIT](LICENSE).