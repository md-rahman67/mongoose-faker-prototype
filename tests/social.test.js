const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generateData } = require("../");

const mongoose = require("mongoose");

// Four social counters. Their default values must be whole numbers.
const socialSchema = new mongoose.Schema({
    likes: Number,
    dislikes: Number,
    followers: Number,
    views: Number
});

const Post = mongoose.model("SemanticSocialPost", socialSchema);

test("generate 100 posts and check social generators", async () => {
    const posts = await generateData(Post, 100);
    assert.strictEqual(posts.length, 100);

    posts.forEach(post => {
        for (const field of ["likes", "dislikes", "followers", "views"]) {
            assert.strictEqual(typeof post[field], "number");
            assert.ok(Number.isInteger(post[field]));
            assert.ok(post[field] >= 0);
        }
        assert.ok(post.likes <= 10000);
        assert.ok(post.dislikes <= 10000);
        assert.ok(post.followers <= 100000);
        assert.ok(post.views <= 100000);
        // Independent counters do not promise relationships such as likes <= views.
    });
});
