# seed-fake-data

Generate fake data from your Mongoose models. Version 1.0.0.

Writing sample data by hand takes time. This package reads your schema and makes data for tests, demos, and local development.

**It only generates data. It does not connect to MongoDB or save anything for you.**

## Features

- 45 generators for names, emails, addresses, products, dates, and more.
- Uses field names and schema types to choose values.
- Supports enums, string lengths, some regex patterns, and number and date ranges.
- Handles nested objects and arrays with custom lengths.
- Uses Mongoose defaults and validates each document.

See the [generator guide](https://github.com/md-rahman67/seed-fake-data/blob/main/docs/generators.md) for all 45 generators, exact aliases, default ranges, and detailed rules.

## Requirements and installation

Supported Node.js versions:
- Node.js 22.13.0 or later (22.x)
- Node.js 23.5.0 or later (23.x)
- Node.js 24.0.0 or later

The package depends on Mongoose `^9.13.1`. Older major versions are not covered by its declared requirements.

```sh
npm install seed-fake-data
```

If your app does not already list Mongoose as a dependency, run `npm install mongoose@^9.13.1` too.
You only need MongoDB when saving data or using validators that query it.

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

`await generateData(model, count = 10, arrayLengths = {})`

| Parameter | Default | What to pass |
| --- | --- | --- |
| `model` | Required | A Mongoose model, not a schema alone. |
| `count` | `10` | A whole number of documents, zero or more. `0` returns `[]`. |
| `arrayLengths` | `{}` | An object with array paths and their lengths. Each length must be a whole number, zero or more. |

Returns a promise with an array of plain objects after Mongoose validation. They are not saved documents.
Dates and ObjectIds keep their types. Mongoose's `toObject()` options can change the result.
Invalid inputs or failed generation or validation reject the call. No partial batch is returned.

## Save data to MongoDB

Using the same imports and `User` model, replace `main()` and its call with this:

```js
async function seed() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/seed_demo');
    const users = await generateData(User, 10);
    await User.insertMany(users);
    console.log('Saved 10 users.');
  } finally {
    await mongoose.disconnect();
  }
}

seed().catch(console.error);
```

This adds records to your database. It does not clear existing data.

## Custom array lengths

Arrays get 3 items by default. Pass `0` for an empty array.
With the same imports, call this inside an async function:

```js
const Product = mongoose.model('Product', new mongoose.Schema({
  tags: [String],
  reviews: [{ name: String, rating: Number }]
}));
const products = await generateData(Product, 2, { tags: 0, reviews: 5 });
```

Each product has no tags and 5 reviews. Explicit schema defaults take priority over these lengths.
Use dotted paths for nested arrays, such as `'products.category': 4`.
For arrays like `[[Number]]`, one length applies to every dimension. Separate lengths per dimension are not supported.

## Supported schema types

`String`, `Number`, `Boolean`, `Date`, and `mongoose.Schema.Types.ObjectId` are supported.
You can also use nested objects, embedded documents, and arrays of these types.

Names ignore case, underscores, hyphens, and whitespace. Only the last part of a dotted path is matched.
The type must match too. `email` matches the email generator; `emails` does not.
Defaults and some constraints take priority over names. For example, an email field with a length limit gets letters instead of an email address.

## Important limitations

- Mongoose only. Mixed, Map, Buffer, Decimal128, BigInt, and UUID have no generators. Missing required values can fail validation.
- `unique: true` has limited checks within one call. It does not check existing records, earlier calls, compound indexes, defaults, or fields inside embedded documents. Casting can also create duplicates. See the [full uniqueness limits](https://github.com/md-rahman67/seed-fake-data/blob/main/docs/generators.md#known-limitations).
- ObjectIds are new IDs. They do not link to existing records, even with `ref`.
- Custom validators run, but values are not retried to satisfy them. Complex regex patterns and conflicting rules can fail too.
- Fields are generated separately. Names and emails may not match. Addresses, dates, and counts may not agree with each other.
- Passwords are plain sample strings, not hashes. Generation does not run save hooks.
- There are no public options for a random seed, locale, or custom generators. Large batches stay in memory.

## Tests

From the repository, run `npm install`, then `npm test`. The included tests do not need MongoDB.

## Credits

Built with [Faker.js](https://fakerjs.dev/). Thanks to Faker.js and its open-source contributors.

## License

[MIT](LICENSE).
