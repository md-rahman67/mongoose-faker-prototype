# Generator guide

[Back to the README](../README.md)

This guide covers seed-fake-data 1.0.0. It lists all 45 generators, their aliases, and the rules used to make values.

## All 45 semantic generators

A semantic generator chooses a value from the meaning of a field name. The field type must also match. These are the exact registered aliases; normalized variants also work as explained below. The repeated `last-name` alias is shown as it appears in the source.

Examples are sample outputs, not fixed values. Long text examples are shortened with `...`. Dates are displayed as ISO strings for readability; actual date values are `Date` objects. Date results depend on when you run the code. Numeric ranges below are the defaults before schema bounds are applied.

### Personal details (11)

| Generator | Type | Exact aliases | Example output | Default behavior |
| --- | --- | --- | --- | --- |
| `name` | `String` | `name`, `fullName`, `personName` | `Miss Irma Kulas` | Faker sample value |
| `firstName` | `String` | `firstname`, `fname`, `f-name`, `first_name`, `first-name` | `Elisha` | Faker sample value |
| `lastName` | `String` | `lastName`, `surname`, `familyName`, `lname`, `last_name`, `last-name`, `last-name`, `lastname` | `Simonis` | Faker sample value |
| `username` | `String` | `username`, `userHandle`, `loginName`, `nickname` | `Dee_Spinka` | Faker sample value |
| `email` | `String` | `email`, `mail`, `e-mail`, `userEmail`, `emailAddress` | `Noel_Mayer60@yahoo.com` | Faker sample value |
| `age` | `Number` | `age`, `userAge` | `6` | 0-100 |
| `phoneNumber` | `String` | `phone`, `phoneNumber`, `mobile`, `mobileNumber` | `+12982752984` | International phone format |
| `bio` | `String` | `bio`, `biography`, `userBio`, `profileBio` | `extension lover 🥬` | Faker sample value |
| `avatar` | `String` | `avatar`, `avatarUrl`, `profilePicture`, `profilePictureUrl`, `profileImage`, `profileImageUrl` | `https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/79.jpg` | Faker sample value |
| `website` | `String` | `website`, `websiteUrl`, `homepage`, `homepageUrl`, `personalWebsite`, `companyWebsite` | `https://fatal-couch.biz` | Faker sample value |
| `password` | `String` | `password`, `userPassword`, `accountPassword` | `rmd7yzQd2zVkV4KT` | 16 characters |

### Addresses (7)

| Generator | Type | Exact aliases | Example output | Default behavior |
| --- | --- | --- | --- | --- |
| `address` | `String` | `address`, `location`, `residence`, `addressLine`, `addressLine1`, `addressLine2`, `streetAddress` | `6010 7th Street` | Faker sample value |
| `street` | `String` | `street`, `streetName`, `road`, `roadName`, `home`, `house`, `apartment`, `flat`, `building` | `Israel Fork` | Faker sample value |
| `city` | `String` | `city`, `town`, `village` | `South Wilfred` | Faker sample value |
| `state` | `String` | `state`, `province`, `region` | `North Dakota` | Faker sample value |
| `country` | `String` | `country`, `nation` | `Faroe Islands` | Faker sample value |
| `countryCode` | `String` | `countryCode`, `nationCode`, `isoCode`, `isoCountryCode`, `countryAbbreviation` | `GR` | Two-letter country code |
| `zipCode` | `String` | `pincode`, `postalCode`, `zipCode`, `pin`, `zip` | `82494` | String; can include separators |

### Products and orders (10)

| Generator | Type | Exact aliases | Example output | Default behavior |
| --- | --- | --- | --- | --- |
| `productName` | `String` | `productName`, `productTitle`, `itemName`, `itemTitle` | `Handcrafted Granite Chicken` | Faker sample value |
| `description` | `String` | `description`, `productDescription`, `itemDescription` | `Innovative Hat featuring wasteful technology and Cotton construction` | Faker sample value |
| `category` | `String` | `category`, `productCategory`, `itemCategory` | `Baby` | Faker sample value |
| `brand` | `String` | `brand`, `brandName`, `productBrand`, `itemBrand` | `Turner and Sons` | Faker sample value |
| `sku` | `String` | `sku`, `productSku`, `itemSku`, `stockKeepingUnit` | `VWVDVUHI2P` | 10 uppercase letters or digits |
| `orderNumber` | `String` | `orderNumber`, `orderNo`, `orderCode`, `orderReference` | `ORD-TP06SSFWYQ4E` | ORD- plus 12 uppercase letters or digits |
| `price` | `Number` | `price`, `productPrice` | `1340.89` | 1000-2000; up to 2 decimal places |
| `quantity` | `Number` | `quantity`, `itemQuantity`, `qty`, `stockQuantity` | `79` | 1-100; integer |
| `rating` | `Number` | `rating`, `itemRating`, `productRating` | `3.8` | 1-5; up to 1 decimal place |
| `discount` | `Number` | `discount`, `productDiscount`, `saleDiscount`, `discountPercentage`, `discountRate`, `discountAmount`, `discountValue`, `itemDiscount`, `itemDiscountPercentage`, `itemDiscountRate`, `itemDiscountAmount`, `itemDiscountValue` | `52.2273334220393` | 0-100; floating-point |

### Work (4)

| Generator | Type | Exact aliases | Example output | Default behavior |
| --- | --- | --- | --- | --- |
| `jobTitle` | `String` | `jobTitle`, `jobPosition`, `positionTitle`, `occupation` | `Chief Operations Technician` | Faker sample value |
| `department` | `String` | `department`, `departmentName`, `employeeDepartment` | `Sales` | Engineering, Sales, Marketing, Human Resources, Finance, Operations, Customer Support, or IT |
| `companyName` | `String` | `companyName`, `company`, `employer`, `employerName`, `organizationName` | `Feeney Group` | Faker sample value |
| `salary` | `Number` | `salary`, `employeeSalary` | `98871.46895144439` | 30000-100000; floating-point |

### Content (4)

| Generator | Type | Exact aliases | Example output | Default behavior |
| --- | --- | --- | --- | --- |
| `title` | `String` | `title`, `blogTitle`, `postTitle`, `articleTitle`, `headline` | `Condico adduco clamo cresco vilicus maxime.` | Sentence with 3-8 words |
| `content` | `String` | `content`, `body`, `blogContent`, `postContent`, `articleContent`, `postBody`, `articleBody` | `Doloribus voluptatibus velut crudelis sol atrox caecus argumentum. Tenus canonicus tergum. A...` | 3 paragraphs |
| `slug` | `String` | `slug`, `postSlug`, `blogSlug`, `articleSlug`, `urlSlug` | `suadeo-temptatio-certe` | 3 hyphen-separated words |
| `summary` | `String` | `summary`, `excerpt`, `postSummary`, `articleSummary`, `blogSummary` | `Casso tepidus vulpes ancilla conventus casso paulatim sui. Conservo caput convoco derideo ad...` | 2 sentences |

### Dates (5)

| Generator | Type | Exact aliases | Example output | Default behavior |
| --- | --- | --- | --- | --- |
| `dateOfBirth` | `Date` | `dateOfBirth`, `dob`, `birthDate`, `birthday` | `1995-05-05T18:34:21.681Z` | Birth date |
| `createdAt` | `Date` | `createdAt`, `createdOn`, `createdDate`, `creationDate` | `2026-11-10T10:15:18.035Z` | Past date |
| `updatedAt` | `Date` | `updatedAt`, `updatedOn`, `updatedDate`, `lastUpdated`, `modifiedAt`, `modifiedOn`, `lastModified` | `2026-11-28T17:12:24.844Z` | Recent date |
| `joiningDate` | `Date` | `joiningDate`, `joinDate`, `dateOfJoining`, `joinedAt`, `joinedOn`, `hireDate`, `hiredAt` | `2026-03-05T08:43:22.967Z` | Past date |
| `expiryDate` | `Date` | `expiryDate`, `expirationDate`, `expiresAt`, `expiresOn`, `expiry`, `expiration` | `2027-11-13T06:32:49.559Z` | Future date |

### Social counts (4)

| Generator | Type | Exact aliases | Example output | Default behavior |
| --- | --- | --- | --- | --- |
| `likes` | `Number` | `likes`, `likeCount`, `upvotes`, `upvoteCount`, `voteCount`, `reactionCount` | `7472` | 0-10000; integer |
| `dislikes` | `Number` | `dislikes`, `dislikeCount`, `downvotes`, `downvoteCount` | `4740` | 0-10000; integer |
| `followers` | `Number` | `followers`, `followerCount`, `following`, `followingCount`, `subscribers`, `subscriberCount`, `friendCount`, `friendsCount`, `connections`, `connectionCount`, `networkSize`, `audienceSize`, `communitySize`, `memberCount`, `membersCount`, `supporters`, `supporterCount`, `fans`, `fanCount` | `96399` | 0-100000; integer |
| `views` | `Number` | `views`, `viewCount`, `impressions`, `impressionCount`, `pageViews`, `pageViewCount`, `clicks`, `clickCount`, `visits`, `visitCount` | `64894` | 0-100000; integer |

## Field name matching

Matching follows these steps:

1. Keep the last part of a dotted path. `profile.first_name` becomes `first_name`.
2. Convert it to lowercase.
3. Remove underscores, hyphens, and whitespace.
4. Compare it with each normalized alias and check the schema type.

For example, `firstName`, `FIRST_NAME`, and `first-name` all become `firstname`. `profile.emailAddress` matches the email generator. Array length keys are not normalized; use their actual schema paths.

Matching uses the whole normalized name. It does not use partial words or singularize plurals. `emails` does not match `email`. A field called `email` with type `Number` does not use the string email generator.

The parent path does not change the meaning. For example, `products.name` matches the personal name generator. Use `products.productName` for product names. Unrecognized supported fields use the type fallback described above.

## Supported schema types and constraints

| Schema type | Generation behavior |
| --- | --- |
| `String` | Enum value, regex result, alphabetic string with length limits, matching semantic generator, or a random lorem word, in that order. |
| `Number` | Enum value, matching semantic generator, or a number from 1 to 1000. `min` and `max` adjust numeric ranges. |
| `Boolean` | Random `true` or `false`. |
| `Date` | Date within bounds, matching semantic generator, or a past date. |
| `mongoose.Schema.Types.ObjectId` | A new ObjectId. It does not point to an existing record automatically. |
| Arrays | Elements generated from the supported element type or embedded schema. |
| Nested objects and embedded documents | Their fields are generated recursively. |

### Defaults and validation

A field with `schemaType.options.default !== undefined` is skipped by the generator. Mongoose applies its default, including function defaults. An explicit array default takes priority over `arrayLengths`.

`required` and custom validation rules are checked by Mongoose. The generator does not use them to search for suitable values. A failed validation rejects the call.

The generator skips `_id` and `__v` paths, including those in embedded schemas. Mongoose can still supply IDs through its own defaults.

### Strings

- `enum` takes priority over regex, length rules, and field-name matching.
- `match` must be a `RegExp`. Generation uses Faker's `fromRegExp()` and supports only the patterns it can handle.
- Regex generation checks length limits for up to 100 attempts. Final Mongoose validation checks the value too.
- Both `minlength`/`maxlength` and `minLength`/`maxLength` are read. Lowercase names take priority if both forms exist.
- With length limits but no regex, output is alphabetic. The missing minimum defaults to 1. The missing maximum defaults to `Math.max(min, 20)`.
- With regex, the missing length bounds are 0 and `Infinity`.

For example, `email: { type: String, maxlength: 20 }` gets an alphabetic string, not a semantic email value. Conflicting rules, such as an enum value outside a length limit, can fail validation.

### Numbers

Numeric enums take priority over numeric generators. For other numbers, explicit bounds replace the generator's defaults. If only a maximum is given, the lower bound is the smaller of that maximum and the default minimum. If only a minimum is given, the upper bound is the larger of that minimum and the default maximum.

Generic numbers and `age` use integers when both bounds are integers. Otherwise they use floating-point numbers. `quantity` uses integers. `price` uses up to two decimal places, and `rating` uses up to one. `discount` and `salary` use floating-point generation without a fixed decimal precision.

Social counters always use integers. Their minimum is rounded up and their maximum is rounded down. Invalid ranges, including ranges with no valid integer or allowed decimal step, can cause errors.

### Dates

Explicit `min` or `max` takes priority over semantic date matching. A missing minimum becomes `new Date(0)` (the Unix epoch). A missing maximum becomes the current time. Use valid bounds in the correct order; for example, a future minimum alone can produce an invalid range.

## Array generation

Arrays have **3 elements by default**. Use the third argument to set a length. Use `0` for an empty array. Each length must be a non-negative integer.

```js
const mongoose = require('mongoose');
const { generateData } = require('seed-fake-data');

const Catalog = mongoose.model('ArrayCatalog', new mongoose.Schema({
  tags: [String],
  views: [Number],
  products: [{
    productName: String,
    category: [String]
  }],
  matrix: [[Number]],
  fixedTags: { type: [String], default: ['sample'] }
}));

async function main() {
  const catalogs = await generateData(Catalog, 1, {
    tags: 5,
    views: 0,
    products: 2,
    'products.category': 4,
    matrix: 2,
    fixedTags: 8
  });
  console.dir(catalogs, { depth: null });
}

main().catch(console.error);
```

In this example:

- `tags` has 5 random words. `tags` is not a semantic alias.
- `views` is empty.
- `products` has 2 objects. Each has 4 category strings.
- `matrix` has 2 rows of 2 numbers.
- `fixedTags` remains `['sample']`, because its explicit default wins.

Use full dotted schema paths for nested fields, such as `products.category`. Do not include array indexes. The same length applies to that field in every generated document and array item.

For arrays directly inside arrays, such as `[[Number]]`, the same field path is reused at each level. You cannot set separate lengths for each dimension. With no override, this example would have 3 rows of 3 numbers.

Primitive array items use the array field name for semantic matching. An `email: [String]` field gets email values. An `emails: [String]` field gets random words because `emails` is not a registered alias.

## API reference

### `generateData(model, count = 10, arrayLengths = {})`

```js
const documents = await generateData(Model, 10, { tags: 4 });
```

| Parameter | Default | Description |
| --- | --- | --- |
| `model` | Required | A compiled Mongoose model, such as the result of `mongoose.model()`. Do not pass a schema alone. |
| `count` | `10` | Number of documents. Must be a non-negative integer. `0` returns `[]`. |
| `arrayLengths` | `{}` | An object mapping schema paths to non-negative integer lengths. Unlisted arrays get 3 elements, unless a schema default applies. |

**Return value:** a `Promise` that resolves to an array of plain objects from Mongoose's `toObject()`. These are not saved Mongoose document instances. Schema `toObject` options and transforms can affect the result.

For each document, the function generates values, creates a model instance, calls `await instance.validate()`, and converts it to an object. Documents are processed one at a time.

The promise rejects if generation or validation fails. It does not return a partial batch.

| Invalid input or condition | Error message |
| --- | --- |
| Negative, fractional, or non-number `count` | `Count must be a non-negative integer` |
| `arrayLengths` is null, an array, or not an object | `arrayLengths must be an object` |
| Invalid length for a path | `Invalid array length for <field>` |
| Regex generation cannot meet length limits after 100 tries | `Cannot generate valid string for <field>` |
| Repeated duplicate values reach the retry limit | `Cannot generate unique value for <field>` |

Mongoose and Faker can also raise their own errors. The function does not explicitly check that `model` is valid. Unknown keys in `arrayLengths` have no effect, but their lengths are still checked.

## Known limitations

- **Mongoose only:** version 1.0.0 exports only the Mongoose `generateData()` function.
- **Unsupported types:** there are no generation cases for Mixed, Map, Buffer, Decimal128, BigInt, UUID, or other schema types outside the supported table. Such fields are skipped unless defaults apply. Required unsupported fields can fail validation. Unsupported array elements are not given meaningful generated values.
- **Limited uniqueness:** `unique: true` is checked for paths visited by the outer model loop, within one call only. Nested paths listed directly in `model.schema.paths` can be checked, but fields inside recursively generated embedded documents and document arrays are not checked. Defaults are skipped and are not checked for uniqueness. Compound indexes, existing database records, and earlier calls are not checked.
- **Uniqueness compares generated values:** checks happen before Mongoose casting, setters, or normalization. JavaScript `Set` compares objects by identity, so it does not guarantee distinct dates or deeply distinct arrays and objects. Small value pools can run out. The duplicate loop throws when its attempt counter reaches 100, and can fail even if unused values remain.
- **References are not resolved:** an ObjectId with `ref` still gets a fresh ID. Related records are not created, queried, or populated. Supply valid references yourself before saving.
- **Custom validators are not generation rules:** Mongoose runs them during validation, but the library does not retry values to satisfy them. Validators that query a database need a connection. Invalid defaults can also reject generation.
- **Values are independent:** a city may not belong to the generated country. An email need not match a name. Age need not match date of birth. `updatedAt` is not guaranteed to follow `createdAt`, and likes need not be lower than views.
- **Regex and constraints have limits:** complex regex patterns, conflicting bounds, or combinations of rules may fail. Generation does not solve every possible schema rule.
- **Passwords are sample strings:** the password generator makes 16-character strings. It does not hash them. Generation does not run save hooks.
- **No public configuration for seeds or locales:** `generateData()` has no options for a random seed, locale, custom generator registry, or per-field callback.
- **No streaming:** the full batch stays in memory, and each document is validated in sequence. Large counts and large nested arrays increase time and memory use.
