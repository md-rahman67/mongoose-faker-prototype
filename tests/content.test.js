const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generateData } = require("../");

const mongoose = require("mongoose");

// Four content generators.
const contentSchema = new mongoose.Schema({
    title: String,
    content: String,
    slug: String,
    summary: String
});

const Article = mongoose.model("SemanticArticle", contentSchema);

test("generate 100 articles and check content generators", async () => {
    const articles = await generateData(Article, 100);
    assert.strictEqual(articles.length, 100);

    articles.forEach(article => {
        for (const field of ["title", "content", "slug", "summary"]) {
            assert.strictEqual(typeof article[field], "string");
            assert.ok(article[field].trim().length > 0, field + " should not be empty");
        }

        // The title generator requests between three and eight words.
        const words = article.title.trim().split(/\s+/);
        assert.ok(words.length >= 3 && words.length <= 8);

        // Faker's lorem paragraphs are separated by newlines.
        const paragraphs = article.content.trim().split(/\n+/);
        assert.strictEqual(paragraphs.length, 3);

        assert.match(article.slug, /^[a-z]+-[a-z]+-[a-z]+$/);

        // Lorem sentences end in a period; the summary requests two sentences.
        const sentences = article.summary.trim().split(/\.\s+/);
        assert.strictEqual(sentences.length, 2);
        assert.ok(article.summary.endsWith("."));
    });
});
